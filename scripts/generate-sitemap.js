import fs from 'fs';
import { allProducts } from '../src/data/products.js';
import { blogPosts } from '../src/data/posts.js';

const BASE_URL = 'https://clubhouse-apothecary.pages.dev';

const staticRoutes = [
  '',
  '/shop',
  '/ethos',
  '/blog',
  '/support',
  '/apothecary',
  '/partnerships',
  '/locker-room',
  '/sustainability',
  '/founder',
  '/terms',
  '/privacy',
  '/refunds'
];

const productRoutes = allProducts.map(p => `/shop/${p.slug}`);
const blogRoutes = blogPosts.map(p => `/blog/${p.slug}`);

const allRoutes = [...staticRoutes, ...productRoutes, ...blogRoutes];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allRoutes.map(route => `
  <url>
    <loc>${BASE_URL}${route}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${route === '' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
</urlset>`;

fs.writeFileSync('./public/sitemap.xml', sitemap.trim());
console.log('Sitemap generated successfully.');
