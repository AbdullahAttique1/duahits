"use server";

import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { requireAdmin, signIn, signOut } from "@/lib/auth";
import { getSql } from "@/lib/db";
import { tones } from "@/lib/color-tone";
import { statuses } from "@/lib/orders";
import type { FormState } from "./shop";

export async function login(_: FormState, data: FormData): Promise<FormState> {
  if (!(await signIn(String(data.get("password") ?? "")))) {
    await new Promise((done) => setTimeout(done, 1000)); // slows down guessing
    return { message: "Wrong password." };
  }
  redirect("/admin");
}

export async function logout() {
  await signOut();
  redirect("/admin");
}

/** Trust the file's first bytes, not the type the browser claims. */
function imageType(b: Buffer) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function saveProduct(_: FormState, data: FormData): Promise<FormState> {
  await requireAdmin();
  const text = (key: string, max = 200) => String(data.get(key) ?? "").trim().slice(0, max);
  const id = Number(data.get("id")) || null;
  const name = text("name", 100);
  const price = Number(data.get("price"));
  const category = text("category", 40);
  const description = text("description", 2000);
  const sizes = text("sizes").split(",").map((s) => s.trim()).filter(Boolean).join(",");
  const picked = tones.map((t) => t.id).filter((t) => data.getAll("tones").includes(t)).join(",");
  const isNew = data.get("isNew") === "on";
  let image = text("imageUrl", 1000);
  const file = data.get("photo");

  if (!name || !Number.isInteger(price) || price <= 0) return { message: "Add a name and a price in whole rupees." };

  try {
    const sql = getSql();
    if (file instanceof File && file.size) {
      if (file.size > 2 * 1024 * 1024) return { message: "The photo must be 2 MB or smaller." };
      const bytes = Buffer.from(await file.arrayBuffer());
      const mime = imageType(bytes);
      if (!mime) return { message: "Use a JPG, PNG or WebP photo." };
      const [row] = await sql`INSERT INTO images (mime, data) VALUES (${mime}, ${bytes.toString("base64")}) RETURNING id`;
      image = `/api/images/${row.id}`;
    }
    if (!image.startsWith("https://") && !image.startsWith("/")) {
      return { message: "Upload a photo or paste an https:// image link." };
    }

    if (id) {
      await sql`
        UPDATE products SET name = ${name}, price_pkr = ${price}, image_url = ${image},
          category_id = (SELECT id FROM categories WHERE slug = ${category}),
          description = ${description}, sizes = ${sizes}, tones = ${picked}, is_new = ${isNew}
        WHERE id = ${id}`;
    } else {
      const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "product";
      const slug = `${base}-${Date.now().toString(36)}`;
      await sql`
        INSERT INTO products (category_id, slug, name, price_pkr, image_url, description, sizes, tones, is_new)
        SELECT id, ${slug}::text, ${name}::text, ${price}::int, ${image}::text, ${description}::text,
               ${sizes}::text, ${picked}::text, ${isNew}::boolean
        FROM categories WHERE slug = ${category}`;
    }
  } catch (error) {
    console.error("Could not save product:", error);
    return { message: "Could not save. Check the database is connected and db/schema.sql has been run." };
  }
  if (id) redirect("/admin");
  refresh();
  return { message: `Saved “${name}”.` };
}

export async function deleteProduct(data: FormData) {
  await requireAdmin();
  await getSql()`DELETE FROM products WHERE id = ${Number(data.get("id"))}`;
  refresh();
}

export async function updateOrder(data: FormData) {
  await requireAdmin();
  const status = String(data.get("status"));
  if (!statuses.includes(status)) return;
  await getSql()`
    UPDATE orders SET status = ${status}, paid = ${data.get("paid") === "on"}
    WHERE id = ${Number(data.get("id"))}`;
  refresh();
}
