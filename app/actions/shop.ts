"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { getSql } from "@/lib/db";
import { paymentMethods } from "@/lib/payments";

export type FormState = { message: string };
export type CartLine = { slug: string; size: string; qty: number };

const field = (data: FormData, name: string, max = 200) => String(data.get(name) ?? "").trim().slice(0, max);
const phoneNumber = (value: string) => value.replace(/[\s-]/g, "").replace(/^(\+?92)/, "0");

/** Prices and totals come from the database, never from the browser. */
export async function placeOrder(_: FormState, data: FormData): Promise<FormState> {
  const name = field(data, "name", 80);
  const phone = phoneNumber(field(data, "phone", 20));
  const address = field(data, "address", 300);
  const city = field(data, "city", 60);
  const txn = field(data, "txn", 40);
  const method = paymentMethods().find((m) => m.id === data.get("payment"));

  if (!name || !address || !city) return { message: "Please fill in your name, address and city." };
  if (!/^03\d{9}$/.test(phone)) return { message: "Enter a mobile number like 03001234567." };
  if (!method) return { message: "Choose a payment method." };
  if (method.id !== "cod" && (!method.account || !txn)) {
    return { message: `Send the payment first, then enter the ${method.name} transaction ID.` };
  }

  let lines: CartLine[] = [];
  try {
    const parsed: unknown = JSON.parse(String(data.get("cart")));
    if (Array.isArray(parsed)) {
      lines = parsed.slice(0, 30).map((l) => ({
        slug: String(l?.slug ?? ""), size: String(l?.size ?? ""), qty: Math.trunc(Number(l?.qty)),
      }));
    }
  } catch { /* handled below */ }
  if (!lines.length || lines.some((l) => !l.slug || !(l.qty >= 1 && l.qty <= 10))) {
    return { message: "Your bag is empty." };
  }
  if (!process.env.DATABASE_URL) return { message: "Ordering is not switched on yet: the database is not connected." };

  const code = randomBytes(6).toString("hex").toUpperCase();
  let placed = false;
  try {
    // One statement, so the order and its items are saved together or not at all.
    const rows = await getSql()`
      WITH req AS (
        SELECT * FROM jsonb_to_recordset(${JSON.stringify(lines)}::jsonb) AS r(slug text, size text, qty int)
      ), found AS (
        SELECT p.id, p.name, p.price_pkr, req.size, req.qty
        FROM req JOIN products p ON p.slug = req.slug
          AND (p.sizes = '' OR req.size = ANY(string_to_array(p.sizes, ',')))
      ), placed AS (
        INSERT INTO orders (code, customer_name, phone, address, city, payment_method, txn_id, total_pkr)
        SELECT ${code}::text, ${name}::text, ${phone}::text, ${address}::text, ${city}::text,
               ${method.id}::text, ${method.id === "cod" ? "" : txn}::text, SUM(price_pkr * qty)::int
        FROM found
        HAVING COUNT(*) = (SELECT COUNT(*) FROM req)
        RETURNING id
      ), items AS (
        INSERT INTO order_items (order_id, product_id, name, size, price_pkr, qty)
        SELECT placed.id, found.id, found.name, found.size, found.price_pkr, found.qty FROM placed, found
      )
      SELECT id FROM placed`;
    placed = rows.length === 1;
  } catch (error) {
    console.error("Could not place order:", error);
    return { message: "Something went wrong. Please try again." };
  }
  if (!placed) return { message: "Something in your bag is no longer available. Remove it and try again." };
  redirect(`/order/${code}?new=1`);
}

export async function findOrder(_: FormState, data: FormData): Promise<FormState> {
  const code = field(data, "code", 20).toUpperCase();
  const phone = phoneNumber(field(data, "phone", 20));
  let found = false;
  try {
    const rows = await getSql()`SELECT 1 FROM orders WHERE code = ${code} AND phone = ${phone}`;
    found = rows.length > 0;
  } catch (error) {
    console.error("Could not look up order:", error);
  }
  if (!found) return { message: "No order matches that code and phone number." };
  redirect(`/order/${code}`);
}

export async function subscribe(_: FormState, data: FormData): Promise<FormState> {
  const email = field(data, "email", 120).toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) return { message: "Enter a valid email address." };
  try {
    await getSql()`INSERT INTO subscribers (email) VALUES (${email}) ON CONFLICT DO NOTHING`;
    return { message: "Thank you, you are on the list." };
  } catch (error) {
    console.error("Could not subscribe:", error);
    return { message: "Sign-up is not available right now." };
  }
}
