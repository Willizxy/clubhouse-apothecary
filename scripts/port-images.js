import fs from 'fs';
import path from 'path';
import https from 'https';

const IMAGE_DIR = './temp-port-images';
const SRC_DIR = './src';

if (!fs.existsSync(IMAGE_DIR)) {
  fs.mkdirSync(IMAGE_DIR);
}

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(filepath))
           .on('error', reject)
           .once('close', () => resolve(filepath));
      } else {
        res.resume();
        reject(new Error(`Request Failed With Status Code: ${res.statusCode}`));
      }
    });
  });
};

const getFiles = (dir) => {
  let files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const res = path.resolve(dir, entry.name);
    if (entry.isDirectory()) {
      files = [...files, ...getFiles(res)];
    } else {
      files.push(res);
    }
  }
  return files;
};

async function port() {
  const imageUrls = new Set();
  const files = getFiles(SRC_DIR);
  
  // Also scan sitemap and scripts just in case
  files.push(path.resolve('./index.html'));

  const urlRegex = /https:\/\/i\.postimg\.cc\/[a-zA-Z0-9]+\/[a-zA-Z0-9_-]+\.png/g;

  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const matches = content.match(urlRegex);
    if (matches) {
      matches.forEach(m => imageUrls.add(m));
    }
  });

  console.log(`Found ${imageUrls.size} unique images to port.`);

  const manifest = {};

  for (const url of imageUrls) {
    try {
      const filename = url.split('/').pop();
      const localPath = path.join(IMAGE_DIR, filename);
      console.log(`Downloading: ${url}...`);
      await downloadImage(url, localPath);
      
      const r2Key = `assets/${filename}`;
      manifest[url] = `/api/media/${r2Key}`;
    } catch (err) {
      console.error(`Failed to download ${url}: ${err.message}`);
    }
  }

  fs.writeFileSync('./scripts/image-manifest.json', JSON.stringify(manifest, null, 2));
  
  // Now, update all files in src/ to use the new paths
  files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let modified = false;
    for (const [oldUrl, newUrl] of Object.entries(manifest)) {
      if (content.includes(oldUrl)) {
        content = content.split(oldUrl).join(newUrl);
        modified = true;
      }
    }
    if (modified) {
      fs.writeFileSync(file, content);
      console.log(`Updated: ${file}`);
    }
  });

  console.log('Migration complete.');
}

port();
