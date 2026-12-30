import { neon } from "@neondatabase/serverless";

/** Returns a Neon SQL client. Created on demand so builds work without a database. */
export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See .env.example.");
  return neon(url);
}

let ready: Promise<void> | null = null;

/** Creates any missing tables, so db/schema.sql does not have to be run by hand. */
export function ensureSchema() {
  ready ??= create().catch((error) => { ready = null; throw error; });
  return ready;
}

async function create() {
  const sql = getSql();
  await sql`CREATE TABLE IF NOT EXISTS categories (id SERIAL PRIMARY KEY, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL)`;
  await sql`INSERT INTO categories (slug, name) VALUES ('belts','Belts'), ('shirts','Shirts'), ('blazers','Blazers'),
    ('suits','Suits'), ('trousers','Trousers') ON CONFLICT (slug) DO NOTHING`;
  await sql`CREATE TABLE IF NOT EXISTS products (id SERIAL PRIMARY KEY, category_id INTEGER NOT NULL REFERENCES categories(id),
    slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL, price_pkr INTEGER NOT NULL CHECK (price_pkr >= 0), image_url TEXT NOT NULL,
    is_new BOOLEAN NOT NULL DEFAULT FALSE, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  await sql`CREATE TABLE IF NOT EXISTS orders (id SERIAL PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, address TEXT NOT NULL,
    payment TEXT NOT NULL CHECK (payment IN ('cod','jazzcash','easypaisa')), items JSONB NOT NULL, total_pkr INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  await sql`ALTER TABLE orders ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new'`;
}
