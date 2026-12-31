import { connection } from "next/server";
import { COMING_SOON, isComingSoon } from "./availability";
import { getSql } from "./db";
import { tones } from "./color-tone";
import { featuredProduct } from "./featured-product";
import { lookbook } from "./lookbook";
import { pexelsProducts } from "./pexels-products";
import { placeholder } from "./placeholder-images";
import { slugify } from "./slug";

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  /** Extra photos for the product page. */
  images?: string[];
};

/** Shown until the database is connected and seeded. Names and prices are made up. */
const sampleProducts: Product[] = [
  { id: 201, name: featuredProduct.name, category: "Shirts", price: featuredProduct.price, image: featuredProduct.photos[0].src },
  { id: 202, name: "White Formal Shirt", category: "Shirts", price: 3200, image: placeholder.shirt },
  { id: 203, name: "Charcoal Blazer", category: "Blazers", price: 11500, image: "/images/hero-office.jpg" },
  { id: 204, name: "Brown Leather Belt", category: "Belts", price: 1800, image: placeholder.belt },
  { id: 205, name: "Navy Wedding Suit", category: "Suits", price: 24000, image: placeholder.wedding },
  { id: 206, name: "Navy Blazer", category: "Blazers", price: 14500, image: placeholder.coat },
];

/** Items shown in other home page sections, so each one has a product page. Sample prices. */
const extraProducts: Product[] = [
  ...pexelsProducts,
  { id: 101, name: "Slim Fit Dress Trousers", category: "Trousers", price: 4500, image: lookbook.items[2].image },
  ...tones.flatMap((t) => t.suits).map((s, i) => (
    { id: 102 + i, name: s.name, category: "Suits", price: 16500 + (i % 4) * 2000, image: s.src })),
];

/** Adds the extra items, plus extra photos for the featured suit. */
function withExtras(products: Product[]): Product[] {
  const names = new Set(products.map((p) => p.name));
  return [...products, ...extraProducts.filter((p) => !names.has(p.name))].map((p) =>
    p.name === featuredProduct.name ? { ...p, images: featuredProduct.photos.map((x) => x.src) } : p);
}

/** Finds a product by its id or by its name written as a slug. */
export function findProduct(products: Product[], key: string) {
  return products.find((p) => String(p.id) === key || slugify(p.name) === key);
}

export async function getNewArrivals(): Promise<{ products: Product[]; isSample: boolean }> {
  await connection(); // read at request time so new stock shows without a rebuild
  const sample = { products: sampleProducts.filter((p) => !isComingSoon(p.category)), isSample: true };
  if (!process.env.DATABASE_URL) return sample;
  try {
    const rows = await getSql()`
      SELECT p.id, p.name, c.name AS category, p.price_pkr AS price, p.image_url AS image
      FROM products p
      JOIN categories c ON c.id = p.category_id
      WHERE p.is_new AND c.name <> ALL(${COMING_SOON})
      ORDER BY p.created_at DESC, p.id
      LIMIT 8`;
    return rows.length ? { products: rows as Product[], isSample: false } : sample;
  } catch (error) {
    console.error("Could not load new arrivals:", error);
    return sample;
  }
}

export async function getAllProducts(): Promise<Product[]> {
  await connection();
  if (!process.env.DATABASE_URL) return withExtras(sampleProducts);
  try {
    const rows = await getSql()`
      SELECT p.id, p.name, c.name AS category, p.price_pkr AS price, p.image_url AS image
      FROM products p JOIN categories c ON c.id = p.category_id
      ORDER BY p.created_at DESC, p.id`;
    return withExtras(rows.length ? (rows as Product[]) : sampleProducts);
  } catch (error) {
    console.error("Could not load products:", error);
    return withExtras(sampleProducts);
  }
}

/** Every item the site shows, so its product page and checkout always work. */
export async function getCatalog(): Promise<Product[]> {
  const all = await getAllProducts();
  const names = new Set(all.map((p) => p.name));
  return [...all, ...sampleProducts.filter((p) => !names.has(p.name))];
}
