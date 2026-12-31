import { connection } from "next/server";
import { getSql } from "./db";
import { placeholder } from "./placeholder-images";

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
  tones: string[];
  isNew: boolean;
};

export type Catalogue = { products: Product[]; isSample: boolean };

const jacket = ["36", "38", "40", "42", "44", "46"];
const shirt = ["S", "M", "L", "XL"];
const belt = ["32", "34", "36", "38", "40"];

const sample = (
  id: number, slug: string, name: string, categorySlug: string, price: number, image: string, sizes: string[],
): Product => ({
  id, slug: `sample-${slug}`, name, categorySlug, price, image, sizes,
  category: categorySlug[0].toUpperCase() + categorySlug.slice(1),
  description: "Sample product for preview. Add your own products from the admin page.",
  tones: [], isNew: true,
});

/** Shown until the database has products. Names and prices are made up. */
const sampleProducts: Product[] = [
  sample(1, "charcoal-suit", "Charcoal Two-Piece Suit", "suits", 18500, placeholder.suit, jacket),
  sample(2, "white-shirt", "White Formal Shirt", "shirts", 3200, placeholder.shirt, shirt),
  sample(3, "evening-blazer", "Black Evening Blazer", "blazers", 11500, placeholder.party, jacket),
  sample(4, "brown-belt", "Brown Leather Belt", "belts", 1800, placeholder.belt, belt),
  sample(5, "wedding-suit", "Ivory Wedding Suit", "suits", 24000, placeholder.wedding, jacket),
  sample(6, "overcoat-blazer", "Camel Overcoat Blazer", "blazers", 14500, placeholder.coat, jacket),
];

const list = (value: unknown) => String(value ?? "").split(",").filter(Boolean);

/** All products, newest first. A small shop, so pages filter this list in memory. */
export async function getCatalogue(): Promise<Catalogue> {
  await connection(); // read at request time so new stock shows without a rebuild
  const fallback = { products: sampleProducts, isSample: true };
  if (!process.env.DATABASE_URL) return fallback;
  try {
    const rows = await getSql()`
      SELECT p.id, p.slug, p.name, c.name AS category, c.slug AS category_slug,
             p.price_pkr, p.image_url, p.description, p.sizes, p.tones, p.is_new
      FROM products p
      JOIN categories c ON c.id = p.category_id
      ORDER BY p.created_at DESC, p.id DESC`;
    if (!rows.length) return fallback;
    return {
      isSample: false,
      products: rows.map((r) => ({
        id: r.id, slug: r.slug, name: r.name, category: r.category, categorySlug: r.category_slug,
        price: r.price_pkr, image: r.image_url, description: r.description,
        sizes: list(r.sizes), tones: list(r.tones), isNew: r.is_new,
      })),
    };
  } catch (error) {
    console.error("Could not load products:", error);
    return fallback;
  }
}

export async function getNewArrivals(): Promise<Catalogue> {
  const { products, isSample } = await getCatalogue();
  const fresh = products.filter((p) => p.isNew);
  return { products: (fresh.length ? fresh : products).slice(0, 8), isSample };
}
