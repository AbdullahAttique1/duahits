"use server";

import { isComingSoon } from "@/lib/availability";
import { findProduct, getCatalog } from "@/lib/products";
import { slugify } from "@/lib/slug";
import { ensureSchema, getSql } from "@/lib/db";
import type { Item } from "@/lib/store";

/** Saves an order. Names and prices come from the database, never from the browser. */
export async function placeOrder(form: { name: string; phone: string; address: string; payment: string }, cart: Item[]) {
  const name = form.name.trim().slice(0, 100), address = form.address.trim().slice(0, 500);
  if (!name || !address || !/^03\d{9}$/.test(form.phone) || !["cod", "jazzcash", "easypaisa"].includes(form.payment)
    || !cart.length || cart.length > 30 || cart.some((i) => !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 10))
    return { error: "Please check your details and bag." };
  try {
    await ensureSchema();
    const sql = getSql();
    const catalog = await getCatalog();
    const items = [];
    for (const i of cart) {
      const p = findProduct(catalog, slugify(String(i.name)));
      if (!p || isComingSoon(p.category)) return { error: `${i.name} is not available. Remove it from your bag and try again.` };
      items.push({ name: p.name, price: p.price, size: String(i.size).slice(0, 40), qty: i.qty });
    }
    const total = items.reduce((n, i) => n + i.price * i.qty, 0);
    const [order] = await sql`
      INSERT INTO orders (name, phone, address, payment, items, total_pkr)
      VALUES (${name}, ${form.phone}, ${address}, ${form.payment}, ${JSON.stringify(items)}, ${total})
      RETURNING id`;
    return { id: order.id as number, total };
  } catch (error) {
    console.error("Could not save order:", error);
    // The reason is shown only while developing, never on the live site.
    const reason = process.env.NODE_ENV === "production" ? "" : ` (${error instanceof Error ? error.message : error})`;
    return { error: `Your order could not be saved. Please try again later.${reason}` };
  }
}
