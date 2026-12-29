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
  ('trousers', 'Trousers'), ('shirts', 'Shirts'),
  ('blazers', 'Blazers'), ('suits', 'Suits')
ON CONFLICT (slug) DO NOTHING;
