"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { isAdmin, signIn } from "@/lib/admin-auth";
import { ensureSchema, getSql } from "@/lib/db";

export async function login(form: FormData) {
  const ok = await signIn(String(form.get("password") ?? ""));
  if (!ok) await new Promise((r) => setTimeout(r, 1500)); // slows down guessing
  redirect(ok ? "/admin" : "/admin?m=wrong");
}

export async function logout() {
  (await cookies()).delete("admin");
  redirect("/admin");
}

export async function addProduct(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const text = (key: string) => String(form.get(key) ?? "").trim();
  const name = text("name"), image = text("image"), price = Number(text("price"));
  if (!name || !image.startsWith("https://") || !Number.isInteger(price) || price <= 0) redirect("/admin?m=invalid");
  const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
  await ensureSchema();
  await getSql()`
    INSERT INTO products (category_id, slug, name, price_pkr, image_url, is_new)
    VALUES (${Number(text("category"))}, ${slug}, ${name}, ${price}, ${image}, TRUE)`;
  redirect("/admin?m=added");
}

export async function updatePrice(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const price = Number(form.get("price"));
  if (!Number.isInteger(price) || price <= 0) redirect("/admin?m=invalid");
  await getSql()`UPDATE products SET price_pkr = ${price} WHERE id = ${Number(form.get("id"))}`;
  redirect("/admin?m=saved");
}

export async function deleteProduct(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  await getSql()`DELETE FROM products WHERE id = ${Number(form.get("id"))}`;
  redirect("/admin?m=deleted");
}

export async function setStatus(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const status = String(form.get("status"));
  if (!["new", "confirmed", "shipped", "delivered", "cancelled"].includes(status)) redirect("/admin");
  await getSql()`UPDATE orders SET status = ${status} WHERE id = ${Number(form.get("id"))}`;
  redirect("/admin?m=saved");
}
