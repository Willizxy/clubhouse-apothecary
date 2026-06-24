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
INSERT INTO users (email, password_hash, role, referral_code) VALUES ('admin@clubhouse.com', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'admin', 'CLUBHOUSE-ADMIN');

-- Insert Initial Promos
INSERT INTO discounts (code, type, value, min_purchase) VALUES ('WELCOME10', 'percent', 10, 0);
INSERT INTO discounts (code, type, value, min_purchase) VALUES ('PROPRULES', 'fixed', 5, 30);

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (1, 'the-third-half-oil', 'The Third Half (Full Size)', 'Beard Oil', 'Lemon Verbena, Sweet Orange & Lavender (30ml)', 'Bright, clean, and soothing. The perfect post-match recovery blend.', 18, '/api/media/assets/Third-Half.png', '["/api/media/assets/Third-Half.png","/api/media/assets/Third-Half.png","/api/media/assets/Third-Half.png"]', 50, 0, 0, 0, 'Crafted for the moments after the final whistle, The Third Half is our most refreshing blend. The citrus top notes of Lemon and Sweet Orange provide an immediate pick-me-up, while the Lavender undertones soothe the skin and mind.', 'Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Lemon Verbena Essential Oil, Sweet Orange Essential Oil, Lavender Essential Oil.', 'Apply 3-5 drops to the palm of your hand and massage into a clean, damp beard. Comb through to distribute evenly.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (1, 'The Third Half (Full Size)', 'Lemon Verbena, Sweet Orange & Lavender (30ml)', 'Bright, clean, and soothing. The perfect post-match recovery blend.', 'Beard Oil');

INSERT INTO reviews (product_id, author, rating, date, comment, status)
VALUES (1, 'Gareth D.', 5, 'April 20, 2026', 'The perfect pick-me-up after a Saturday match. Scent is clean and doesn''t linger too heavily.', 'approved');

INSERT INTO reviews (product_id, author, rating, date, comment, status)
VALUES (1, 'Marcus L.', 5, 'April 15, 2026', 'Been looking for something that doesn''t feel like a grease pit. This is it. The lavender really helps the skin.', 'approved');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (2, 'the-set-piece-oil', 'The Set Piece (Full Size)', 'Beard Oil', 'Cedarwood, Bergamot & Oakmoss (30ml)', 'Grounded, earthy, and sophisticated for the club dinner.', 18, '/api/media/assets/the-set-piece.png', '["/api/media/assets/the-set-piece.png","/api/media/assets/the-set-piece.png","/api/media/assets/the-set-piece.png"]', 50, 0, 0, 0, 'A sophisticated, woody profile designed for formal clubhouse occasions. The Set Piece combines the earthy strength of Cedarwood with the complex citrus of Bergamot and the rich depth of Oakmoss.', 'Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Cedarwood Atlas Essential Oil, Bergamot Essential Oil (FCF), Oakmoss Absolute (Evernia Prunastri Extract, Diethyl Phthalate).', 'Massage into the beard and skin underneath. Best used before a social event for a lasting, sophisticated scent profile.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (2, 'The Set Piece (Full Size)', 'Cedarwood, Bergamot & Oakmoss (30ml)', 'Grounded, earthy, and sophisticated for the club dinner.', 'Beard Oil');

INSERT INTO reviews (product_id, author, rating, date, comment, status)
VALUES (2, 'Alun W.', 5, 'April 25, 2026', 'The oakmoss gives it a nice edge. Feels premium. Great for the post-match dinner.', 'approved');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (3, 'the-gainline-oil', 'The Gainline (Full Size)', 'Beard Oil', 'Rosemary, Peppermint, Eucalyptus & Lemon Eucalyptus (30ml)', 'Sharp, cooling, and designed to wake you up before a cold fixture.', 18, '/api/media/assets/The-gainline.png', '["/api/media/assets/The-gainline.png","/api/media/assets/The-gainline.png","/api/media/assets/The-gainline.png"]', 50, 0, 0, 0, 'Built for the early kick-off on a frost-covered pitch. The Gainline uses high concentrations of Peppermint and Eucalyptus to provide a cooling sensation that opens the senses and wakes up the skin.', 'Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Rosemary Essential Oil, Peppermint Essential Oil, Eucalyptus Essential Oil, Lemon Eucalyptus Essential Oil.', 'Apply to a clean beard. The eucalyptus and peppermint are particularly effective at clearing the senses during cold weather match days.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (3, 'The Gainline (Full Size)', 'Rosemary, Peppermint, Eucalyptus & Lemon Eucalyptus (30ml)', 'Sharp, cooling, and designed to wake you up before a cold fixture.', 'Beard Oil');

INSERT INTO reviews (product_id, author, rating, date, comment, status)
VALUES (3, 'Owen F.', 4, 'April 10, 2026', 'Very cooling. Definitely wakes you up. A bit strong if you apply too much, but effective.', 'approved');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (9, 'the-third-half-oil-mini', 'The Third Half (Mini)', 'Beard Oil', 'Lemon Verbena, Sweet Orange & Lavender (15ml)', 'Bright, clean, and soothing. The 15ml mini edition of our post-match blend.', 10, '/api/media/assets/Third-Half.png', '["/api/media/assets/Third-Half.png","/api/media/assets/Third-Half.png","/api/media/assets/Third-Half.png"]', 50, 0, 0, 0, 'Crafted for the moments after the final whistle. The citrus top notes of Lemon and Sweet Orange provide an immediate pick-me-up, while the Lavender undertones soothe the skin and mind. Pocket-sized for your kit bag.', 'Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Lemon Verbena Essential Oil, Sweet Orange Essential Oil, Lavender Essential Oil.', 'Apply 2-3 drops to the palm of your hand and massage into a clean, damp beard.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (9, 'The Third Half (Mini)', 'Lemon Verbena, Sweet Orange & Lavender (15ml)', 'Bright, clean, and soothing. The 15ml mini edition of our post-match blend.', 'Beard Oil');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (10, 'the-set-piece-oil-mini', 'The Set Piece (Mini)', 'Beard Oil', 'Cedarwood, Bergamot & Oakmoss (15ml)', 'Grounded, earthy, and sophisticated. The 15ml mini edition for the club dinner.', 10, '/api/media/assets/the-set-piece.png', '["/api/media/assets/the-set-piece.png","/api/media/assets/the-set-piece.png","/api/media/assets/the-set-piece.png"]', 50, 0, 0, 0, 'A sophisticated, woody profile designed for formal clubhouse occasions. The Set Piece combines the earthy strength of Cedarwood with the complex citrus of Bergamot and the rich depth of Oakmoss. In a handy 15ml mini.', 'Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Cedarwood Atlas Essential Oil, Bergamot Essential Oil (FCF), Oakmoss Absolute (Evernia Prunastri Extract, Diethyl Phthalate).', 'Massage 2-3 drops into the beard and skin underneath.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (10, 'The Set Piece (Mini)', 'Cedarwood, Bergamot & Oakmoss (15ml)', 'Grounded, earthy, and sophisticated. The 15ml mini edition for the club dinner.', 'Beard Oil');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (11, 'the-gainline-oil-mini', 'The Gainline (Mini)', 'Beard Oil', 'Rosemary, Peppermint, Eucalyptus & Lemon Eucalyptus (15ml)', 'Sharp, cooling, and designed to wake you up. The 15ml mini edition.', 10, '/api/media/assets/The-gainline.png', '["/api/media/assets/The-gainline.png","/api/media/assets/The-gainline.png","/api/media/assets/The-gainline.png"]', 50, 0, 0, 0, 'Built for the early kick-off on a frost-covered pitch. The Gainline uses high concentrations of Peppermint and Eucalyptus to provide a cooling sensation that opens the senses. 15ml travel bottle.', 'Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Rosemary Essential Oil, Peppermint Essential Oil, Eucalyptus Essential Oil, Lemon Eucalyptus Essential Oil.', 'Apply to a clean beard. The eucalyptus and peppermint are particularly effective at clearing the senses during cold match days.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (11, 'The Gainline (Mini)', 'Rosemary, Peppermint, Eucalyptus & Lemon Eucalyptus (15ml)', 'Sharp, cooling, and designed to wake you up. The 15ml mini edition.', 'Beard Oil');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (4, 'the-third-half-butter', 'The Third Half (Full Size)', 'Beard Butter', 'Lemon Verbena, Sweet Orange & Lavender (50ml)', 'Deep conditioning with a light hold. The perfect post-match recovery blend.', 22, '/api/media/assets/thirdhalfbutt.png', '["/api/media/assets/thirdhalfbutt.png","/api/media/assets/thirdhalfbutt.png","/api/media/assets/thirdhalfbutt.png"]', 50, 0, 0, 0, 'Combining the refreshing scent of The Third Half with the deep conditioning power of Shea and Mango butter. Perfect for long-term beard health and light styling.', 'Refined Organic Shea Butter, Mango Butter, Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Lemon Verbena Essential Oil, Sweet Orange Essential Oil, Lavender Essential Oil.', 'Scoop a small amount, melt between palms, and apply thoroughly through the beard. Best applied at night for deep conditioning.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (4, 'The Third Half (Full Size)', 'Lemon Verbena, Sweet Orange & Lavender (50ml)', 'Deep conditioning with a light hold. The perfect post-match recovery blend.', 'Beard Butter');

INSERT INTO reviews (product_id, author, rating, date, comment, status)
VALUES (4, 'James T.', 5, 'May 1, 2026', 'Softens the beard like nothing else. The butter is smooth and absorbs well.', 'approved');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (5, 'the-set-piece-butter', 'The Set Piece (Full Size)', 'Beard Butter', 'Cedarwood, Bergamot & Oakmoss (50ml)', 'Smooth, earthy conditioning for the club dinner.', 22, '/api/media/assets/setpiecebutt.png', '["/api/media/assets/setpiecebutt.png","/api/media/assets/setpiecebutt.png","/api/media/assets/setpiecebutt.png"]', 50, 0, 0, 0, 'A heavy-duty conditioner with our signature sophisticated scent. Tames flyaways and provides a healthy, matte sheen suitable for the formal clubhouse setting.', 'Refined Organic Shea Butter, Mango Butter, Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Cedarwood Atlas Essential Oil, Bergamot Essential Oil (FCF), Oakmoss Absolute (Evernia Prunastri Extract, Diethyl Phthalate).', 'Work a pea-sized amount into the beard to tame stray hairs and lock in moisture. Provides a soft, manageable hold.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (5, 'The Set Piece (Full Size)', 'Cedarwood, Bergamot & Oakmoss (50ml)', 'Smooth, earthy conditioning for the club dinner.', 'Beard Butter');

INSERT INTO reviews (product_id, author, rating, date, comment, status)
VALUES (5, 'Liam K.', 5, 'April 29, 2026', 'Holds those stray hairs in place without feeling stiff. Scent is incredible.', 'approved');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (6, 'the-gainline-butter', 'The Gainline (Full Size)', 'Beard Butter', 'Rosemary, Peppermint, Eucalyptus & Lemon Eucalyptus (50ml)', 'Cooling moisture to lock in hydration before a warm fixture.', 22, '/api/media/assets/gainlinebutt.png', '["/api/media/assets/gainlinebutt.png","/api/media/assets/gainlinebutt.png","/api/media/assets/gainlinebutt.png"]', 50, 0, 0, 0, 'Designed to lock in moisture and protect the beard during physical exertion. The cooling essential oils provide a refreshing sensation that lasts through the warm-up.', 'Refined Organic Shea Butter, Mango Butter, Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Rosemary Essential Oil, Peppermint Essential Oil, Eucalyptus Essential Oil, Lemon Eucalyptus Essential Oil.', 'Apply before heading out to the pitch to provide a protective layer against the elements and friction.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (6, 'The Gainline (Full Size)', 'Rosemary, Peppermint, Eucalyptus & Lemon Eucalyptus (50ml)', 'Cooling moisture to lock in hydration before a warm fixture.', 'Beard Butter');

INSERT INTO reviews (product_id, author, rating, date, comment, status)
VALUES (6, 'Finn R.', 4, 'April 22, 2026', 'Great protection for the winter matches. Smells very fresh.', 'approved');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (12, 'the-third-half-butter-mini', 'The Third Half Butter (Mini)', 'Beard Butter', 'Lemon Verbena, Sweet Orange & Lavender (15ml)', 'Deep conditioning with a light hold. The 15ml mini edition.', 10, '/api/media/assets/thirdhalfbutt.png', '["/api/media/assets/thirdhalfbutt.png","/api/media/assets/thirdhalfbutt.png","/api/media/assets/thirdhalfbutt.png"]', 50, 0, 0, 0, 'Combining the refreshing scent of The Third Half with the deep conditioning power of Shea and Mango butter. Pocket-sized 15ml tin.', 'Refined Organic Shea Butter, Mango Butter, Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Lemon Verbena Essential Oil, Sweet Orange Essential Oil, Lavender Essential Oil.', 'Scoop a small amount, melt between palms, and apply thoroughly through the beard.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (12, 'The Third Half Butter (Mini)', 'Lemon Verbena, Sweet Orange & Lavender (15ml)', 'Deep conditioning with a light hold. The 15ml mini edition.', 'Beard Butter');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (13, 'the-set-piece-butter-mini', 'The Set Piece Butter (Mini)', 'Beard Butter', 'Cedarwood, Bergamot & Oakmoss (15ml)', 'Smooth, earthy conditioning. The 15ml mini edition.', 10, '/api/media/assets/setpiecebutt.png', '["/api/media/assets/setpiecebutt.png","/api/media/assets/setpiecebutt.png","/api/media/assets/setpiecebutt.png"]', 50, 0, 0, 0, 'A heavy-duty conditioner with our signature sophisticated scent. Tames flyaways and provides a healthy, matte sheen. Pocket-sized 15ml tin.', 'Refined Organic Shea Butter, Mango Butter, Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Cedarwood Atlas Essential Oil, Bergamot Essential Oil (FCF), Oakmoss Absolute (Evernia Prunastri Extract, Diethyl Phthalate).', 'Work a pea-sized amount into the beard to tame stray hairs and lock in moisture.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (13, 'The Set Piece Butter (Mini)', 'Cedarwood, Bergamot & Oakmoss (15ml)', 'Smooth, earthy conditioning. The 15ml mini edition.', 'Beard Butter');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (14, 'the-gainline-butter-mini', 'The Gainline Butter (Mini)', 'Beard Butter', 'Rosemary, Peppermint, Eucalyptus & Lemon Eucalyptus (15ml)', 'Cooling moisture to lock in hydration. The 15ml mini edition.', 10, '/api/media/assets/gainlinebutt.png', '["/api/media/assets/gainlinebutt.png","/api/media/assets/gainlinebutt.png","/api/media/assets/gainlinebutt.png"]', 50, 0, 0, 0, 'Designed to lock in moisture and protect the beard during physical exertion. The cooling essential oils provide a refreshing sensation. Pocket-sized 15ml tin.', 'Refined Organic Shea Butter, Mango Butter, Jojoba Oil, Meadowfoam Seed Oil, Castor Oil, Rosemary Essential Oil, Peppermint Essential Oil, Eucalyptus Essential Oil, Lemon Eucalyptus Essential Oil.', 'Apply before heading out to the pitch to provide a protective layer against the elements.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (14, 'The Gainline Butter (Mini)', 'Rosemary, Peppermint, Eucalyptus & Lemon Eucalyptus (15ml)', 'Cooling moisture to lock in hydration. The 15ml mini edition.', 'Beard Butter');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (15, 'the-mini-scent-flight', 'The Mini Scent Flight', 'Gift Set', '3x 15ml Oils (Complete Mini Collection)', 'Sample all three of our signature rugby-themed oils in kit-bag-friendly 15ml bottles.', 25, '/api/media/assets/room.png', '["/api/media/assets/room.png","/api/media/assets/room.png","/api/media/assets/room.png"]', 50, 0, 0, 0, 'This flight is for the player who wants to rotate their match day routine. Includes 15ml bottles of The Third Half, The Set Piece, and The Gainline. Saves £5 off individual mini retail.', 'See individual product descriptions for full listings.', 'Select the appropriate scent flight bottle for your pre or post-match ritual.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (15, 'The Mini Scent Flight', '3x 15ml Oils (Complete Mini Collection)', 'Sample all three of our signature rugby-themed oils in kit-bag-friendly 15ml bottles.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (16, 'the-full-scent-flight', 'The Full Scent Flight', 'Gift Set', '3x 30ml Oils (Complete Collection)', 'Unbeatable value on our complete 30ml oil rotation. Triggers Free Shipping.', 45, '/api/media/assets/room.png', '["/api/media/assets/room.png","/api/media/assets/room.png","/api/media/assets/room.png"]', 50, 0, 0, 0, 'Deploy all three signature formulations. The Full Scent Flight includes 30ml bottles of The Third Half, The Set Piece, and The Gainline. Saves £9 off individual retail.', 'See individual product descriptions for full listings.', 'Apply 3-5 drops of your selected oil post-game or pre-event.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (16, 'The Full Scent Flight', '3x 30ml Oils (Complete Collection)', 'Unbeatable value on our complete 30ml oil rotation. Triggers Free Shipping.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (17, 'the-third-half-mini-duo', 'The Third Half Mini Duo', 'Gift Set', '15ml Oil + 15ml Butter (Lemon, Orange & Lavender)', 'Perfect introduction to post-match recovery. 15ml oil and 15ml butter duo.', 18, '/api/media/assets/Third-Half.png', '["/api/media/assets/Third-Half.png","/api/media/assets/Third-Half.png","/api/media/assets/Third-Half.png"]', 50, 0, 0, 0, 'Train your daily beard care. Combines a 15ml oil and 15ml butter of The Third Half post-match formulation. Individual mini retail value is £20.', 'See individual product descriptions for ingredients.', 'Apply the oil first for deep conditioning, followed by the butter for hold and protection.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (17, 'The Third Half Mini Duo', '15ml Oil + 15ml Butter (Lemon, Orange & Lavender)', 'Perfect introduction to post-match recovery. 15ml oil and 15ml butter duo.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (18, 'the-set-piece-mini-duo', 'The Set Piece Mini Duo', 'Gift Set', '15ml Oil + 15ml Butter (Cedarwood & Oakmoss)', 'Sophisticated earthiness on-the-go. 15ml oil and 15ml butter duo.', 18, '/api/media/assets/the-set-piece.png', '["/api/media/assets/the-set-piece.png","/api/media/assets/the-set-piece.png","/api/media/assets/the-set-piece.png"]', 50, 0, 0, 0, 'Sized for the travel case. Includes a 15ml oil and 15ml butter of The Set Piece clubhouse blend. Individual mini retail value is £20.', 'See individual product descriptions for ingredients.', 'Apply the oil first for deep conditioning, followed by the butter for hold and protection.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (18, 'The Set Piece Mini Duo', '15ml Oil + 15ml Butter (Cedarwood & Oakmoss)', 'Sophisticated earthiness on-the-go. 15ml oil and 15ml butter duo.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (19, 'the-gainline-mini-duo', 'The Gainline Mini Duo', 'Gift Set', '15ml Oil + 15ml Butter (Peppermint & Eucalyptus)', 'Cooling pre-match preparation kit. 15ml oil and 15ml butter duo.', 18, '/api/media/assets/The-gainline.png', '["/api/media/assets/The-gainline.png","/api/media/assets/The-gainline.png","/api/media/assets/The-gainline.png"]', 50, 0, 0, 0, 'Frosty mornings sorted. Features a 15ml oil and 15ml butter of The Gainline cooling blend. Individual mini retail value is £20.', 'See individual product descriptions for ingredients.', 'Apply the oil first for deep conditioning, followed by the butter for hold and protection.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (19, 'The Gainline Mini Duo', '15ml Oil + 15ml Butter (Peppermint & Eucalyptus)', 'Cooling pre-match preparation kit. 15ml oil and 15ml butter duo.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (20, 'the-third-half-full-size-duo', 'The Third Half Full Duo', 'Gift Set', '30ml Oil + 50ml Butter (Lemon, Orange & Lavender)', 'The ultimate post-match routine. 30ml oil and 50ml butter. Triggers Free Shipping.', 35, '/api/media/assets/Third-Half.png', '["/api/media/assets/Third-Half.png","/api/media/assets/Third-Half.png","/api/media/assets/Third-Half.png"]', 50, 0, 0, 0, 'The heavyweight daily conditioning routine. Includes The Third Half 30ml oil and 50ml butter. Saves £5 off individual retail pricing.', 'See individual product descriptions for ingredients.', 'Apply the oil first for deep conditioning, followed by the butter for hold and protection.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (20, 'The Third Half Full Duo', '30ml Oil + 50ml Butter (Lemon, Orange & Lavender)', 'The ultimate post-match routine. 30ml oil and 50ml butter. Triggers Free Shipping.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (21, 'the-set-piece-full-size-duo', 'The Set Piece Full Duo', 'Gift Set', '30ml Oil + 50ml Butter (Cedarwood & Oakmoss)', 'Complete formal clubhouse conditioning duo. Triggers Free Shipping.', 35, '/api/media/assets/the-set-piece.png', '["/api/media/assets/the-set-piece.png","/api/media/assets/the-set-piece.png","/api/media/assets/the-set-piece.png"]', 50, 0, 0, 0, 'Earthy sophisticated grooming. Includes The Set Piece 30ml oil and 50ml butter. Saves £5 off individual retail pricing.', 'See individual product descriptions for ingredients.', 'Apply the oil first for deep conditioning, followed by the butter for hold and protection.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (21, 'The Set Piece Full Duo', '30ml Oil + 50ml Butter (Cedarwood & Oakmoss)', 'Complete formal clubhouse conditioning duo. Triggers Free Shipping.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (22, 'the-gainline-full-size-duo', 'The Gainline Full Duo', 'Gift Set', '30ml Oil + 50ml Butter (Peppermint & Eucalyptus)', 'Cooling match day protection kit. Triggers Free Shipping.', 35, '/api/media/assets/The-gainline.png', '["/api/media/assets/The-gainline.png","/api/media/assets/The-gainline.png","/api/media/assets/The-gainline.png"]', 50, 0, 0, 0, 'Complete match day protection. Includes The Gainline 30ml oil and 50ml butter. Saves £5 off individual retail pricing.', 'See individual product descriptions for ingredients.', 'Apply the oil first for deep conditioning, followed by the butter for hold and protection.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (22, 'The Gainline Full Duo', '30ml Oil + 50ml Butter (Peppermint & Eucalyptus)', 'Cooling match day protection kit. Triggers Free Shipping.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (23, 'the-mini-grand-slam', 'The Mini Grand Slam', 'Gift Set', 'All 3 Minis: 3x Oils + 3x Butters (15ml)', 'The ultimate trial bundle. All 3 oils and all 3 butters in mini 15ml sizes. Triggers Free Shipping.', 49, '/api/media/assets/room.png', '["/api/media/assets/room.png","/api/media/assets/room.png","/api/media/assets/room.png"]', 50, 0, 0, 0, 'A clean sweep of the entire Clubhouse line. Features three 15ml mini oils and three 15ml mini butters. Individual mini retail value is £60.', 'See individual product descriptions for details.', 'Rotate between scents depending on the fixture requirements.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (23, 'The Mini Grand Slam', 'All 3 Minis: 3x Oils + 3x Butters (15ml)', 'The ultimate trial bundle. All 3 oils and all 3 butters in mini 15ml sizes. Triggers Free Shipping.', 'Gift Set');

INSERT INTO products (id, slug, name, type, notes, desc, price, image, images, stock_quantity, isNew, isLimited, isSoldOut, details, ingredients, usage)
VALUES (24, 'the-full-size-grand-slam', 'The Full Size Grand Slam', 'Gift Set', 'All 3 Full: 3x Oils (30ml) + 3x Butters (50ml)', 'The ultimate premium hero item. Complete full size catalog bundle. Triggers Free Shipping.', 95, '/api/media/assets/room.png', '["/api/media/assets/room.png","/api/media/assets/room.png","/api/media/assets/room.png"]', 50, 0, 0, 0, 'A premium hero gift. Includes all three 30ml beard oils and all three 50ml beard butters. Individual retail value is £120.', 'See individual product descriptions for details.', 'Complete apothecary rotation for the starting lineup.');

INSERT INTO products_fts (id, name, notes, desc, type)
VALUES (24, 'The Full Size Grand Slam', 'All 3 Full: 3x Oils (30ml) + 3x Butters (50ml)', 'The ultimate premium hero item. Complete full size catalog bundle. Triggers Free Shipping.', 'Gift Set');

INSERT INTO posts (id, slug, title, date, category, excerpt, image, content)
VALUES (1, 'post-match-recovery-ritual', 'The Post-Match Recovery: More Than Just a Shower', 'May 12, 2026', 'Rituals', 'The transition from the final whistle to the clubhouse pint is a sacred ritual. Here is how to master the recovery.', '/api/media/assets/room.png', '
      <p>Rugby is a game of intense physicality. After 80 minutes of rucks, mauls, and tackles, your body—and your beard—have taken a beating. The "Third Half" isn''t just about the social aspect; it''s about the transition from warrior to gentleman.</p>
      
      <h3>Step 1: The Cleanse</h3>
      <p>The mud of the pitch is a badge of honor, but it''s not something you want to bring to the bar. A hot shower is the first step in resetting your system. Use a gentle cleanser that doesn''t strip your skin of its natural oils.</p>
      
      <h3>Step 2: Hydration</h3>
      <p>Both internal and external. While a pint is traditional, ensure you''re drinking water to counteract the physical exertion. For your beard, this is the critical window. While the hair is still slightly damp and the pores are open, apply a high-quality oil like <strong>The Third Half</strong>.</p>
      
      <h3>Step 3: The Groom</h3>
      <p>A quick comb through with a sandalwood comb will distribute the oil and ensure you''re looking sharp for the club dinner. It''s about respect—for your teammates, your opponents, and yourself.</p>
    ');

INSERT INTO posts_fts (id, title, excerpt, content, category)
VALUES (1, 'The Post-Match Recovery: More Than Just a Shower', 'The transition from the final whistle to the clubhouse pint is a sacred ritual. Here is how to master the recovery.', '
      <p>Rugby is a game of intense physicality. After 80 minutes of rucks, mauls, and tackles, your body—and your beard—have taken a beating. The "Third Half" isn''t just about the social aspect; it''s about the transition from warrior to gentleman.</p>
      
      <h3>Step 1: The Cleanse</h3>
      <p>The mud of the pitch is a badge of honor, but it''s not something you want to bring to the bar. A hot shower is the first step in resetting your system. Use a gentle cleanser that doesn''t strip your skin of its natural oils.</p>
      
      <h3>Step 2: Hydration</h3>
      <p>Both internal and external. While a pint is traditional, ensure you''re drinking water to counteract the physical exertion. For your beard, this is the critical window. While the hair is still slightly damp and the pores are open, apply a high-quality oil like <strong>The Third Half</strong>.</p>
      
      <h3>Step 3: The Groom</h3>
      <p>A quick comb through with a sandalwood comb will distribute the oil and ensure you''re looking sharp for the club dinner. It''s about respect—for your teammates, your opponents, and yourself.</p>
    ', 'Rituals');

INSERT INTO posts (id, slug, title, date, category, excerpt, image, content)
VALUES (2, 'science-of-essential-oils', 'The Science of Scent: Why We Use Essential Oils', 'May 5, 2026', 'Science', 'Synthetic fragrances have no place in a rugby kit bag. We dive into why pure essential oils are the gold standard.', '/api/media/assets/thirdhalfbutt.png', '
      <p>At Clubhouse Apothecary, we have a strict "no synthetics" policy. But why does it matter? It''s not just about being "natural"—it''s about performance and health.</p>
      
      <h3>The Problem with ''Fragrance''</h3>
      <p>Most commercial grooming products use "Fragrance" or "Parfum"—blanket terms that can hide hundreds of synthetic chemicals, many of which are known skin irritants or endocrine disruptors. For a rugby player whose skin is already stressed from physical contact and weather, these are a recipe for disaster.</p>
      
      <h3>The Power of Essential Oils</h3>
      <p>We use 100% pure essential oils like Cedarwood, Peppermint, and Bergamot. These aren''t just for scent; they carry therapeutic properties:</p>
      <ul>
        <li><strong>Cedarwood:</strong> Known for its antiseptic and anti-inflammatory properties.</li>
        <li><strong>Peppermint:</strong> Provides a cooling sensation and helps wake up the skin.</li>
        <li><strong>Bergamot:</strong> A natural mood booster that helps ease post-match adrenaline.</li>
      </ul>
      
      <p>By choosing apothecary-grade ingredients, we ensure your beard smells like the outdoors, not a laboratory.</p>
    ');

INSERT INTO posts_fts (id, title, excerpt, content, category)
VALUES (2, 'The Science of Scent: Why We Use Essential Oils', 'Synthetic fragrances have no place in a rugby kit bag. We dive into why pure essential oils are the gold standard.', '
      <p>At Clubhouse Apothecary, we have a strict "no synthetics" policy. But why does it matter? It''s not just about being "natural"—it''s about performance and health.</p>
      
      <h3>The Problem with ''Fragrance''</h3>
      <p>Most commercial grooming products use "Fragrance" or "Parfum"—blanket terms that can hide hundreds of synthetic chemicals, many of which are known skin irritants or endocrine disruptors. For a rugby player whose skin is already stressed from physical contact and weather, these are a recipe for disaster.</p>
      
      <h3>The Power of Essential Oils</h3>
      <p>We use 100% pure essential oils like Cedarwood, Peppermint, and Bergamot. These aren''t just for scent; they carry therapeutic properties:</p>
      <ul>
        <li><strong>Cedarwood:</strong> Known for its antiseptic and anti-inflammatory properties.</li>
        <li><strong>Peppermint:</strong> Provides a cooling sensation and helps wake up the skin.</li>
        <li><strong>Bergamot:</strong> A natural mood booster that helps ease post-match adrenaline.</li>
      </ul>
      
      <p>By choosing apothecary-grade ingredients, we ensure your beard smells like the outdoors, not a laboratory.</p>
    ', 'Science');

INSERT INTO posts (id, slug, title, date, category, excerpt, image, content)
VALUES (3, 'front-row-beard-care', 'Front Row Beard Care: Dealing with the Scrums', 'April 28, 2026', 'Grooming', 'Scrums are the ultimate test for a beard. Here is how to keep yours intact when the pressure is on.', '/api/media/assets/gainlinebutt.png', '
      <p>If you play in the tight five, your beard is in the line of fire. Constant friction against jerseys and opponents can lead to breakage and "beard burn."</p>
      
      <h3>Protection is Key</h3>
      <p>Before the match, consider using a beard butter rather than just an oil. The beeswax in our butters provides a light protective layer that helps reduce friction damage during rucks and scrums.</p>
      
      <h3>The Gainline Profile</h3>
      <p>Many of our forwards swear by <strong>The Gainline</strong> before a match. The cooling eucalyptus and peppermint help with breathing and keep you feeling sharp in the middle of a heavy set-piece.</p>
    ');

INSERT INTO posts_fts (id, title, excerpt, content, category)
VALUES (3, 'Front Row Beard Care: Dealing with the Scrums', 'Scrums are the ultimate test for a beard. Here is how to keep yours intact when the pressure is on.', '
      <p>If you play in the tight five, your beard is in the line of fire. Constant friction against jerseys and opponents can lead to breakage and "beard burn."</p>
      
      <h3>Protection is Key</h3>
      <p>Before the match, consider using a beard butter rather than just an oil. The beeswax in our butters provides a light protective layer that helps reduce friction damage during rucks and scrums.</p>
      
      <h3>The Gainline Profile</h3>
      <p>Many of our forwards swear by <strong>The Gainline</strong> before a match. The cooling eucalyptus and peppermint help with breathing and keep you feeling sharp in the middle of a heavy set-piece.</p>
    ', 'Grooming');

INSERT INTO posts (id, slug, title, date, category, excerpt, image, content)
VALUES (4, 'starting-xv-marcus-t', 'The Starting XV: Marcus T., Fly-Half', 'April 15, 2026', 'Ambassador', 'We sit down with local fly-half Marcus to discuss pre-game rituals, directing the backline, and his post-match recovery.', '/api/media/assets/room.png', '
      <p><em>As part of our "Starting XV" series, we profile the players who embody the spirit of Clubhouse Apothecary. This week, we spoke with Marcus T., a fly-half known for his tactical kicking and immaculate post-match presentation.</em></p>
      
      <h3>The Pre-Game Ritual</h3>
      <p><strong>CA:</strong> Marcus, talk us through your Saturday morning.</p>
      <p><strong>Marcus:</strong> "It''s all about routine. A big breakfast, foam rolling, and reviewing the opposition''s defensive shape. I like to get to the club early. The calm before the storm in the changing room is my favorite part of the week."</p>
      
      <h3>The Pressure of the 10 Shirt</h3>
      <p><strong>CA:</strong> You''re directing traffic out there. How do you handle the pressure?</p>
      <p><strong>Marcus:</strong> "Communication. If the forwards are doing the hard graft, the least I can do is put them in the right areas of the pitch. You have to stay cool under pressure, which isn''t always easy when a 115kg flanker is running at you."</p>

      <h3>The Third Half</h3>
      <p><strong>CA:</strong> What''s your recovery routine once the whistle blows?</p>
      <p><strong>Marcus:</strong> "First things first, a hot shower to get the mud off. Then it''s straight into the grooming routine. I use <strong>The Set Piece Beard Oil</strong>. The cedarwood scent is fantastic, and it immediately makes me feel human again before heading to the bar for a pint with the opposition."</p>
    ');

INSERT INTO posts_fts (id, title, excerpt, content, category)
VALUES (4, 'The Starting XV: Marcus T., Fly-Half', 'We sit down with local fly-half Marcus to discuss pre-game rituals, directing the backline, and his post-match recovery.', '
      <p><em>As part of our "Starting XV" series, we profile the players who embody the spirit of Clubhouse Apothecary. This week, we spoke with Marcus T., a fly-half known for his tactical kicking and immaculate post-match presentation.</em></p>
      
      <h3>The Pre-Game Ritual</h3>
      <p><strong>CA:</strong> Marcus, talk us through your Saturday morning.</p>
      <p><strong>Marcus:</strong> "It''s all about routine. A big breakfast, foam rolling, and reviewing the opposition''s defensive shape. I like to get to the club early. The calm before the storm in the changing room is my favorite part of the week."</p>
      
      <h3>The Pressure of the 10 Shirt</h3>
      <p><strong>CA:</strong> You''re directing traffic out there. How do you handle the pressure?</p>
      <p><strong>Marcus:</strong> "Communication. If the forwards are doing the hard graft, the least I can do is put them in the right areas of the pitch. You have to stay cool under pressure, which isn''t always easy when a 115kg flanker is running at you."</p>

      <h3>The Third Half</h3>
      <p><strong>CA:</strong> What''s your recovery routine once the whistle blows?</p>
      <p><strong>Marcus:</strong> "First things first, a hot shower to get the mud off. Then it''s straight into the grooming routine. I use <strong>The Set Piece Beard Oil</strong>. The cedarwood scent is fantastic, and it immediately makes me feel human again before heading to the bar for a pint with the opposition."</p>
    ', 'Ambassador');

INSERT INTO posts (id, slug, title, date, category, excerpt, image, content)
VALUES (5, 'winter-mud-to-summer-sevens', 'Winter Mud to Summer Sevens: Grooming Transition', 'April 02, 2026', 'Grooming', 'As the 15s season ends and Sevens begins, your grooming routine needs to adapt to the changing climate and pace.', '/api/media/assets/thirdhalfbutt.png', '
      <p>The transition from the grueling winter 15s season to the fast-paced, sun-drenched Sevens tournaments requires a shift in your approach to recovery and grooming.</p>
      
      <h3>Ditch the Heavy Butters (For Now)</h3>
      <p>During the winter, the heavy protection of a Shea-based beard butter is essential against the biting cold and wind. In the summer, you want something lighter. Transition to using purely beard oils during the day to keep the skin breathable while still providing necessary hydration.</p>
      
      <h3>The Summer Scent Profile</h3>
      <p>Put away the heavy, woody scents of winter. Summer Sevens is about energy and refreshment. We highly recommend switching to <strong>The Third Half</strong>. The bright notes of Lemon and Sweet Orange are perfect for tournament days.</p>
      
      <h3>Sun Protection is Non-Negotiable</h3>
      <p>If you''re spending all day at a Sevens tournament, ensure you are applying SPF to your face and any exposed skin. Your beard provides some natural protection, but the skin underneath can still burn. Apply your beard oil *after* your sunscreen has fully absorbed.</p>
    ');

INSERT INTO posts_fts (id, title, excerpt, content, category)
VALUES (5, 'Winter Mud to Summer Sevens: Grooming Transition', 'As the 15s season ends and Sevens begins, your grooming routine needs to adapt to the changing climate and pace.', '
      <p>The transition from the grueling winter 15s season to the fast-paced, sun-drenched Sevens tournaments requires a shift in your approach to recovery and grooming.</p>
      
      <h3>Ditch the Heavy Butters (For Now)</h3>
      <p>During the winter, the heavy protection of a Shea-based beard butter is essential against the biting cold and wind. In the summer, you want something lighter. Transition to using purely beard oils during the day to keep the skin breathable while still providing necessary hydration.</p>
      
      <h3>The Summer Scent Profile</h3>
      <p>Put away the heavy, woody scents of winter. Summer Sevens is about energy and refreshment. We highly recommend switching to <strong>The Third Half</strong>. The bright notes of Lemon and Sweet Orange are perfect for tournament days.</p>
      
      <h3>Sun Protection is Non-Negotiable</h3>
      <p>If you''re spending all day at a Sevens tournament, ensure you are applying SPF to your face and any exposed skin. Your beard provides some natural protection, but the skin underneath can still burn. Apply your beard oil *after* your sunscreen has fully absorbed.</p>
    ', 'Grooming');

INSERT INTO posts (id, slug, title, date, category, excerpt, image, content)
VALUES (6, 'treating-turf-burn', 'The Recovery Room: Treating Turf Burn Before the Club Dinner', 'May 18, 2026', 'Recovery', 'Turf burn is the modern rugby player''s badge of honor, but it requires immediate attention. Here is the protocol.', '/api/media/assets/the-set-piece.png', '
      <p><em>Welcome to The Recovery Room, where we address the holistic physical toll of the game.</em></p>
      <p>With the rise of 4G and artificial pitches, "turf burn" (friction abrasions) has become one of the most common post-match complaints. It''s painful, prone to infection, and looks terrible under a crisp white shirt at the club dinner.</p>
      
      <h3>The Immediate Aftermath</h3>
      <p>Do not wait until you get home. The moment you are off the pitch, the clock starts. The golden rule is: <strong>Clean it immediately.</strong></p>
      <p>Use saline solution or clean water and a mild, unscented soap. Do not scrub aggressively, but ensure all black rubber crumb and dirt are removed. Yes, it will sting. It is necessary.</p>
      
      <h3>The Healing Phase</h3>
      <p>Once clean and dry, apply an antiseptic cream or a hydrocolloid dressing if the area is large. Keep it covered for the first 24 hours to prevent infection and keep the wound bed moist, which accelerates healing and reduces scarring.</p>
      
      <h3>The Apothecary Approach</h3>
      <p>While our oils are primarily for grooming, the <strong>cedarwood</strong> in <em>The Set Piece</em> has natural antiseptic properties. While we don''t recommend applying it directly to an open wound, once the burn has scabbed over and is in the dry, itchy healing phase, a drop of our botanical oils can help soothe the surrounding skin and reduce tightness.</p>
    ');

INSERT INTO posts_fts (id, title, excerpt, content, category)
VALUES (6, 'The Recovery Room: Treating Turf Burn Before the Club Dinner', 'Turf burn is the modern rugby player''s badge of honor, but it requires immediate attention. Here is the protocol.', '
      <p><em>Welcome to The Recovery Room, where we address the holistic physical toll of the game.</em></p>
      <p>With the rise of 4G and artificial pitches, "turf burn" (friction abrasions) has become one of the most common post-match complaints. It''s painful, prone to infection, and looks terrible under a crisp white shirt at the club dinner.</p>
      
      <h3>The Immediate Aftermath</h3>
      <p>Do not wait until you get home. The moment you are off the pitch, the clock starts. The golden rule is: <strong>Clean it immediately.</strong></p>
      <p>Use saline solution or clean water and a mild, unscented soap. Do not scrub aggressively, but ensure all black rubber crumb and dirt are removed. Yes, it will sting. It is necessary.</p>
      
      <h3>The Healing Phase</h3>
      <p>Once clean and dry, apply an antiseptic cream or a hydrocolloid dressing if the area is large. Keep it covered for the first 24 hours to prevent infection and keep the wound bed moist, which accelerates healing and reduces scarring.</p>
      
      <h3>The Apothecary Approach</h3>
      <p>While our oils are primarily for grooming, the <strong>cedarwood</strong> in <em>The Set Piece</em> has natural antiseptic properties. While we don''t recommend applying it directly to an open wound, once the burn has scabbed over and is in the dry, itchy healing phase, a drop of our botanical oils can help soothe the surrounding skin and reduce tightness.</p>
    ', 'Recovery');

INSERT INTO posts (id, slug, title, date, category, excerpt, image, content)
VALUES (7, 'sleep-post-match-ritual', 'The Recovery Room: Why Sleep is Your Best Post-Match Ritual', 'May 22, 2026', 'Recovery', 'You can ice-bath all you want, but if you aren''t sleeping, you aren''t recovering. The science of the post-match crash.', '/api/media/assets/The-gainline.png', '
      <p><em>Welcome to The Recovery Room, where we address the holistic physical toll of the game.</em></p>
      <p>We spend a lot of time talking about the "Third Half"—the pints, the camaraderie, the transition back to civilian life. But what happens when you finally get home? The adrenaline wears off, the bruises stiffen, and the real recovery begins.</p>
      
      <h3>The Adrenaline Problem</h3>
      <p>After an 80-minute battle, your central nervous system is in overdrive. Cortisol and adrenaline levels are spiked. This is why many players find it incredibly difficult to fall asleep on a Saturday night, despite being physically exhausted.</p>
      
      <h3>The Wind-Down Protocol</h3>
      <p>To combat this, you need a deliberate wind-down routine to signal to your parasympathetic nervous system that the threat has passed.</p>
      <ul>
        <li><strong>Drop the Core Temperature:</strong> A hot shower at the club is great for muscles, but a cooler shower before bed drops your core temperature, a key biological trigger for sleep.</li>
        <li><strong>Aromatherapy:</strong> This is where <em>The Third Half</em> beard oil shines. The lavender essential oil isn''t just for scent; it''s clinically proven to lower heart rate and blood pressure, aiding relaxation. Massage it into your beard and breathe deeply.</li>
        <li><strong>Magnesium:</strong> Consider a high-quality magnesium supplement or a ZMA (Zinc and Magnesium Aspartate) complex to help relax cramped muscles.</li>
      </ul>
      
      <p>Remember: Muscle tissue is torn on the pitch, but it is rebuilt in the bedroom. Prioritize your sleep.</p>
    ');

INSERT INTO posts_fts (id, title, excerpt, content, category)
VALUES (7, 'The Recovery Room: Why Sleep is Your Best Post-Match Ritual', 'You can ice-bath all you want, but if you aren''t sleeping, you aren''t recovering. The science of the post-match crash.', '
      <p><em>Welcome to The Recovery Room, where we address the holistic physical toll of the game.</em></p>
      <p>We spend a lot of time talking about the "Third Half"—the pints, the camaraderie, the transition back to civilian life. But what happens when you finally get home? The adrenaline wears off, the bruises stiffen, and the real recovery begins.</p>
      
      <h3>The Adrenaline Problem</h3>
      <p>After an 80-minute battle, your central nervous system is in overdrive. Cortisol and adrenaline levels are spiked. This is why many players find it incredibly difficult to fall asleep on a Saturday night, despite being physically exhausted.</p>
      
      <h3>The Wind-Down Protocol</h3>
      <p>To combat this, you need a deliberate wind-down routine to signal to your parasympathetic nervous system that the threat has passed.</p>
      <ul>
        <li><strong>Drop the Core Temperature:</strong> A hot shower at the club is great for muscles, but a cooler shower before bed drops your core temperature, a key biological trigger for sleep.</li>
        <li><strong>Aromatherapy:</strong> This is where <em>The Third Half</em> beard oil shines. The lavender essential oil isn''t just for scent; it''s clinically proven to lower heart rate and blood pressure, aiding relaxation. Massage it into your beard and breathe deeply.</li>
        <li><strong>Magnesium:</strong> Consider a high-quality magnesium supplement or a ZMA (Zinc and Magnesium Aspartate) complex to help relax cramped muscles.</li>
      </ul>
      
      <p>Remember: Muscle tissue is torn on the pitch, but it is rebuilt in the bedroom. Prioritize your sleep.</p>
    ', 'Recovery');