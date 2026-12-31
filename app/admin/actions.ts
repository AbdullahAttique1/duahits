"use server";

import { UTApi } from "uploadthing/server";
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

async function uploadImage(file: FormDataEntryValue | null, back: string) {
  if (!(file instanceof File) || !file.size) return "";
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 4 * 1024 * 1024) redirect(`${back}?m=file`);
  const result = await new UTApi().uploadFiles(file).catch((error) => { console.error(error); return null; });
  if (!result?.data) redirect(`${back}?m=upload`);
  return result.data.ufsUrl;
}

export async function addProduct(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const text = (key: string) => String(form.get(key) ?? "").trim();
  let image = text("image");
  const file = form.get("file");
  const name = text("name"), price = Number(text("price"));
  if (!name || !Number.isInteger(price) || price <= 0) redirect("/admin/products/new?m=invalid");
  image = (await uploadImage(file, "/admin/products/new")) || image;
  if (!image.startsWith("https://")) redirect("/admin/products/new?m=invalid");
  const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
  await ensureSchema();
  await getSql()`
    INSERT INTO products (category_id, slug, name, price_pkr, image_url, is_new)
    VALUES (${Number(text("category"))}, ${slug}, ${name}, ${price}, ${image}, TRUE)`;
  redirect("/admin/products?m=added");
}

export async function updateProduct(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const name = String(form.get("name") ?? "").trim(), price = Number(form.get("price"));
  if (!name || !Number.isInteger(price) || price <= 0) redirect("/admin/products?m=invalid");
  const image = await uploadImage(form.get("file"), "/admin/products");
  await getSql()`
    UPDATE products SET name = ${name}, price_pkr = ${price}, category_id = ${Number(form.get("category"))},
      image_url = COALESCE(NULLIF(${image}, ''), image_url)
    WHERE id = ${Number(form.get("id"))}`;
  redirect("/admin/products?m=saved");
}

export async function deleteProduct(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  await getSql()`DELETE FROM products WHERE id = ${Number(form.get("id"))}`;
  redirect("/admin/products?m=deleted");
}

export async function setStatus(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const status = String(form.get("status"));
  if (!["new", "confirmed", "shipped", "delivered", "cancelled"].includes(status)) redirect("/admin");
  await getSql()`UPDATE orders SET status = ${status} WHERE id = ${Number(form.get("id"))}`;
  redirect("/admin/orders?m=saved");
}
