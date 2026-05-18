import fs from 'fs';
import { allProducts } from '../src/data/products.js';
import { blogPosts } from '../src/data/posts.js';
import crypto from 'crypto';

const manifest = JSON.parse(fs.readFileSync('./scripts/image-manifest.json', 'utf8'));

const getR2Url = (oldUrl) => manifest[oldUrl] || oldUrl;

// Use a simple hash for the admin password in this prototype
const hashPassword = (password) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

let sql = `
DROP TABLE IF EXISTS posts_fts;
DROP TABLE IF EXISTS products_fts;
DROP TABLE IF EXISTS rate_limits;
DROP TABLE IF EXISTS leads;
DROP TABLE IF EXISTS referrals;
DROP TABLE IF EXISTS gallery;
DROP TABLE IF EXISTS discounts;
DROP TABLE IF EXISTS subscriptions;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'customer',
  avatar_url TEXT,
  preferences TEXT DEFAULT '{}',
  caps_balance INTEGER DEFAULT 0,
  referral_code TEXT NOT NULL UNIQUE,
  reset_token TEXT,
  reset_token_expiry DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Leads table for forms
CREATE TABLE leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL, -- 'support' or 'partnership'
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Basic Rate Limiting table
CREATE TABLE rate_limits (
  key TEXT PRIMARY KEY,
  attempts INTEGER DEFAULT 0,
  last_attempt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- FTS5 Virtual Tables for Search
CREATE VIRTUAL TABLE products_fts USING fts5(id UNINDEXED, name, notes, desc, type);
CREATE VIRTUAL TABLE posts_fts USING fts5(id UNINDEXED, title, excerpt, content, category);

CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  notes TEXT NOT NULL,
  desc TEXT NOT NULL,
  price INTEGER NOT NULL,
  image TEXT NOT NULL,
  images TEXT DEFAULT '[]',
  stock_quantity INTEGER DEFAULT 50,
  isNew BOOLEAN,
  isLimited BOOLEAN,
  isSoldOut BOOLEAN,
  details TEXT,
  ingredients TEXT,
  usage TEXT
);

CREATE TABLE reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER,
  author TEXT NOT NULL,
  rating INTEGER NOT NULL,
  date TEXT NOT NULL,
  comment TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  FOREIGN KEY(product_id) REFERENCES products(id)
);

CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  shipping_address TEXT NOT NULL,
  total_amount INTEGER NOT NULL,
  status TEXT DEFAULT 'pending',
  tracking_number TEXT,
  shipped_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price_at_purchase INTEGER NOT NULL,
  FOREIGN KEY(order_id) REFERENCES orders(id),
  FOREIGN KEY(product_id) REFERENCES products(id)
);

CREATE TABLE subscriptions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  frequency_days INTEGER NOT NULL,
  status TEXT DEFAULT 'active',
  next_billing_date DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(product_id) REFERENCES products(id)
);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  category TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  image TEXT NOT NULL,
  content TEXT NOT NULL
);

CREATE TABLE discounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  code TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL, -- 'percent' or 'fixed'
  value INTEGER NOT NULL,
  min_purchase INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE gallery (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  user_handle TEXT NOT NULL,
  image_url TEXT NOT NULL,
  caption TEXT,
  status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE referrals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  referrer_id INTEGER NOT NULL,
  referred_user_id INTEGER,
  referral_code TEXT NOT NULL,
  order_id TEXT,
  status TEXT DEFAULT 'pending', -- 'pending', 'completed'
  bonus_awarded BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(referrer_id) REFERENCES users(id),
  FOREIGN KEY(referred_user_id) REFERENCES users(id),
  FOREIGN KEY(order_id) REFERENCES orders(id)
);

-- Insert Default Admin
INSERT INTO users (email, password_hash, role, referral_code) VALUES ('admin@clubhouse.com', '${hashPassword('admin123')}', 'admin', 'CLUBHOUSE-ADMIN');

-- Insert Initial Promos
INSERT INTO discounts (code, type, value, min_purchase) VALUES ('WELCOME10', 'percent', 10, 0);
INSERT INTO discounts (code, type, value, min_purchase) VALUES ('PROPRULES', 'fixed', 5, 30);
`;

const escapeString = (str) => str ? str.replace(/'/g, "''") : '';

allProducts.forEach(p => {
  const r2Image = getR2Url(p.image);
  const gallery = JSON.stringify([r2Image, r2Image, r2Image]);
  sql += `
INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (${p.id}, '${escapeString(p.slug)}', '${escapeString(p.name)}', '${escapeString(p.type)}', '${escapeString(p.notes)}', '${escapeString(p.desc)}', ${p.price}, '${escapeString(r2Image)}', '${gallery}', 50, ${p.isNew ? 1 : 0}, ${p.isLimited ? 1 : 0}, ${p.isSoldOut ? 1 : 0}, '${escapeString(p.details)}', '${escapeString(p.ingredients)}', '${escapeString(p.usage)}');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (${p.id}, '${escapeString(p.name)}', '${escapeString(p.notes)}', '${escapeString(p.desc)}', '${escapeString(p.type)}');
`;

  if (p.reviews && p.reviews.length > 0) {
    p.reviews.forEach(r => {
      sql += `
INSERT INTO reviews (product_id, author, rating, date, comment, status)
VALUES (${p.id}, '${escapeString(r.author)}', ${r.rating}, '${escapeString(r.date)}', '${escapeString(r.comment)}', 'approved');
`;
    });
  }
});

blogPosts.forEach(p => {
  const r2Image = getR2Url(p.image);
  sql += `
INSERT INTO posts (id, slug, title, date, category, excerpt, image, content)
VALUES (${p.id}, '${escapeString(p.slug)}', '${escapeString(p.title)}', '${escapeString(p.date)}', '${escapeString(p.category)}', '${escapeString(p.excerpt)}', '${escapeString(r2Image)}', '${escapeString(p.content)}');

INSERT INTO posts_fts (id, title, excerpt, content, category)
VALUES (${p.id}, '${escapeString(p.title)}', '${escapeString(p.excerpt)}', '${escapeString(p.content)}', '${escapeString(p.category)}');
`;
});

fs.writeFileSync('./schema.sql', sql.trim());
console.log('schema.sql generated with updated discounts table');
