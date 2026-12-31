import Link from "next/link";
import { getSql } from "@/lib/db";
import { deleteProduct, updateProduct } from "../actions";
import Shell, { card, field, small } from "../Shell";

async function load() {
  const sql = getSql();
  const categories = await sql`SELECT id, name FROM categories ORDER BY name`;
  const products = await sql`SELECT id, name, price_pkr, image_url, category_id FROM products ORDER BY id DESC`;
  return (
    <>
      <Link href="/admin/products/new" className={`${small} mb-5 inline-block`}>+ Add product</Link>
      {!products.length && <p className={card}>You have not added any products yet. Built-in sample products cannot be edited here.</p>}
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] items-start gap-4">
        {products.map((p) => (
          <li key={p.id} className={`${card} space-y-3`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image_url} alt="" referrerPolicy="no-referrer" className="aspect-[4/5] w-full rounded-xl object-cover object-top" />
            <p className="font-serif text-xl">{p.name}</p>
            <p className="text-sm font-semibold">Rs {p.price_pkr.toLocaleString("en-PK")}</p>
            <Link href={`/products/${p.id}`} className="text-xs underline">View in store</Link>
            <details>
              <summary className="cursor-pointer text-sm font-semibold">Edit</summary>
              <form key={`${p.name}-${p.price_pkr}-${p.category_id}-${p.image_url}`} action={updateProduct} className="mt-2 space-y-2">
                <input type="hidden" name="id" value={p.id} />
                <input name="name" required defaultValue={p.name} aria-label="Name" className={field} />
                <input name="price" type="number" min="1" step="1" required defaultValue={p.price_pkr} aria-label="Price in rupees" className={field} />
                <select name="category" defaultValue={p.category_id} aria-label="Category" className={field}>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input name="file" type="file" accept="image/jpeg,image/png,image/webp" aria-label="New image (optional)" className={field} />
                <button className={small}>Save changes</button>
              </form>
            </details>
            <details>
              <summary className="cursor-pointer text-xs font-semibold text-red-800">Delete</summary>
              <form action={deleteProduct}>
                <input type="hidden" name="id" value={p.id} />
                <button className="mt-2 w-full rounded-lg bg-red-800 py-2 text-xs font-semibold text-white">Yes, delete</button>
              </form>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Page({ searchParams }: PageProps<"/admin/products">) {
  return <Shell title="Products" searchParams={searchParams as Promise<{ m?: string }>} load={load} />;
}
