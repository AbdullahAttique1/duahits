-- Run once in the Neon SQL Editor.
CREATE TABLE IF NOT EXISTS categories (
  id    SERIAL PRIMARY KEY,
  slug  TEXT NOT NULL UNIQUE,
  name  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id           SERIAL PRIMARY KEY,
  category_id  INTEGER NOT NULL REFERENCES categories(id),
  slug         TEXT NOT NULL UNIQUE,
  name         TEXT NOT NULL,
  price_pkr    INTEGER NOT NULL CHECK (price_pkr >= 0),
  image_url    TEXT NOT NULL,
  is_new       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO categories (slug, name) VALUES
  ('belts', 'Belts'), ('shirts', 'Shirts'),
  ('blazers', 'Blazers'), ('suits', 'Suits')
ON CONFLICT (slug) DO NOTHING;

-- Shop, checkout and admin. Safe to run again on an existing database.
ALTER TABLE products ADD COLUMN IF NOT EXISTS description TEXT NOT NULL DEFAULT '';
ALTER TABLE products ADD COLUMN IF NOT EXISTS sizes TEXT NOT NULL DEFAULT '';  -- comma separated
ALTER TABLE products ADD COLUMN IF NOT EXISTS tones TEXT NOT NULL DEFAULT '';  -- comma separated

CREATE TABLE IF NOT EXISTS images (
  id    SERIAL PRIMARY KEY,
  mime  TEXT NOT NULL,
  data  TEXT NOT NULL            -- base64
);

CREATE TABLE IF NOT EXISTS orders (
  id             SERIAL PRIMARY KEY,
  code           TEXT NOT NULL UNIQUE,
  customer_name  TEXT NOT NULL,
  phone          TEXT NOT NULL,
  address        TEXT NOT NULL,
  city           TEXT NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('cod', 'jazzcash', 'easypaisa')),
  txn_id         TEXT NOT NULL DEFAULT '',
  total_pkr      INTEGER NOT NULL,
  status         TEXT NOT NULL DEFAULT 'new',
  paid           BOOLEAN NOT NULL DEFAULT FALSE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
  name       TEXT NOT NULL,
  size       TEXT NOT NULL DEFAULT '',
  price_pkr  INTEGER NOT NULL,
  qty        INTEGER NOT NULL CHECK (qty > 0)
);

CREATE TABLE IF NOT EXISTS subscribers (
  email      TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
