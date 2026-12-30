import { Suspense } from "react";
import { connection } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { ensureSchema, getSql } from "@/lib/db";
import { addProduct, deleteProduct, login, logout, setStatus, updatePrice } from "./actions";

const field = "block w-full rounded-lg border border-ink/30 bg-white/40 p-3";
const card = "rounded-xl bg-white/40 p-4";
const button = "bg-ink px-6 py-3 text-ivory";
const messages: Record<string, string> = {
  wrong: "Sign-in failed. Check the password.", added: "Product added.", saved: "Saved.", deleted: "Product deleted.",
  invalid: "Enter a name, a whole price and an image link starting with https://.",
};
type Order = { id: number; name: string; phone: string; address: string; payment: string; total_pkr: number; created_at: Date; status: string;
  items: { name: string; size: string; qty: number }[] };

async function Admin({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  await connection();
  const { m = "" } = await searchParams;
  const note = <p role="status" className="my-4">{messages[m]}</p>;
  if ((process.env.ADMIN_PASSWORD?.length ?? 0) < 12) return (
    <p>Admin is not set up. Add ADMIN_PASSWORD (at least 12 characters) to .env.local, then restart the server.</p>
  );
  if (!(await isAdmin())) return (
    <form action={login} className="max-w-sm">
      {note}
      <input type="password" name="password" required aria-label="Password" placeholder="Admin password" className={field} />
      <button className={`${button} mt-3`}>Sign in</button>
    </form>
  );
  let categories, orders: Order[], products;
  try {
    await ensureSchema();
    const sql = getSql();
    categories = await sql`SELECT id, name FROM categories ORDER BY name`;
    orders = (await sql`SELECT * FROM orders ORDER BY id DESC LIMIT 100`) as Order[];
    products = await sql`SELECT id, name, price_pkr, image_url FROM products ORDER BY id DESC`;
  } catch (error) {
    console.error(error);
    return <p>Database not reachable. Check DATABASE_URL in .env.local (it must be a Neon connection string), then open /api/health.</p>;
  }
  const sales = orders.filter((o) => o.status !== "cancelled").reduce((n, o) => n + o.total_pkr, 0);
  const stats = [["Orders", orders.length], ["New orders", orders.filter((o) => o.status === "new").length],
    ["Order value", `Rs ${sales.toLocaleString("en-PK")}`], ["Products", products.length]];
  return (
    <>
      <nav className="flex flex-wrap items-center gap-4 text-sm font-semibold">
        <a href="#orders">Orders</a><a href="#add">Add product</a><a href="#products">Products</a><a href="/">View store</a>
        <form action={logout} className="ml-auto"><button className="underline">Sign out</button></form>
      </nav>
      {note}
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className={card}><dt className="text-xs uppercase">{label}</dt><dd className="font-serif text-3xl">{value}</dd></div>
        ))}
      </dl>
      <p className="mt-2 text-xs">Figures cover the latest 100 orders.</p>

      <h2 id="orders" className="mt-10 mb-3 font-serif text-3xl">Orders</h2>
      {!orders.length && <p>No orders yet.</p>}
      <ul className="space-y-3">
        {orders.map((o) => (
          <li key={o.id} className={`${card} break-words`}>
            <p className="font-semibold">#{o.id} · {o.name} · Rs {o.total_pkr.toLocaleString("en-PK")} · {o.payment.toUpperCase()}</p>
            <p>{o.phone}, {o.address}</p>
            <p>{o.items.map((i) => `${i.qty} × ${i.name} (${i.size || "no size"})`).join(", ")}</p>
            <p className="text-sm">{new Date(o.created_at).toLocaleString("en-PK", { timeZone: "Asia/Karachi" })}</p>
            <form action={setStatus} className="mt-2 flex gap-2">
              <input type="hidden" name="id" value={o.id} />
              <select key={o.status} name="status" defaultValue={o.status} aria-label="Order status" className="border p-2">
                {["new", "confirmed", "shipped", "delivered", "cancelled"].map((v) => <option key={v}>{v}</option>)}
              </select>
              <button className="underline">Update</button>
            </form>
          </li>
        ))}
      </ul>

      <h2 id="add" className="mt-10 font-serif text-3xl">Add product</h2>
      <form action={addProduct} className="mt-4 max-w-md space-y-3">
        <input name="name" required aria-label="Name" placeholder="Name" className={field} />
        <input name="price" type="number" min="1" step="1" required aria-label="Price in rupees" placeholder="Price (Rs)" className={field} />
        <select name="category" aria-label="Category" className={field}>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input name="image" type="url" required aria-label="Image link" placeholder="Image link (https://…)" className={field} />
        <button className={button}>Add product</button>
      </form>

      <h2 id="products" className="mt-10 mb-3 font-serif text-3xl">Products</h2>
      {!products.length && <p>No products in the database yet. The store is showing built-in samples.</p>}
      <ul className="space-y-3">
        {products.map((p) => (
          <li key={p.id} className={`${card} flex flex-wrap items-center gap-3`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image_url} alt="" referrerPolicy="no-referrer" className="h-16 w-12 object-cover" />
            <a href={`/products/${p.id}`} className="flex-1 font-semibold">{p.name}</a>
            <form action={updatePrice} className="flex gap-2">
              <input type="hidden" name="id" value={p.id} />
              <input name="price" type="number" min="1" key={p.price_pkr} defaultValue={p.price_pkr} aria-label={`Price of ${p.name}`} className="w-28 border p-2" />
              <button className="underline">Save</button>
            </form>
            <details>
              <summary className="cursor-pointer text-sm">Delete</summary>
              <form action={deleteProduct}>
                <input type="hidden" name="id" value={p.id} />
                <button className="text-sm font-semibold text-red-800">Yes, delete</button>
              </form>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Page({ searchParams }: PageProps<"/admin">) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="" className="mb-3 h-20 w-auto rounded-xl" />
      <h1 className="mb-6 font-serif text-4xl">Dua Fits admin</h1>
      <Suspense fallback={<p>Loading…</p>}><Admin searchParams={searchParams as Promise<{ m?: string }>} /></Suspense>
    </main>
  );
}
