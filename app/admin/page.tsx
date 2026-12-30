import { Suspense, type ReactNode } from "react";
import { connection } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { ensureSchema, getSql } from "@/lib/db";
import { addProduct, deleteProduct, login, logout, setStatus, updatePrice } from "./actions";

const field = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm focus:border-sand";
const card = "rounded-2xl bg-white/80 p-5 shadow-lg shadow-ink/5 ring-1 ring-ink/5";
const button = "rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-ivory transition hover:-translate-y-0.5 hover:shadow-lg";
const small = "rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-ivory hover:opacity-85";
const tones: Record<string, string> = {
  new: "bg-amber-100 text-amber-900", confirmed: "bg-sky-100 text-sky-900", shipped: "bg-violet-100 text-violet-900",
  delivered: "bg-emerald-100 text-emerald-900", cancelled: "bg-red-100 text-red-900",
};
const link = "rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap hover:bg-ivory/10 hover:text-sand";

/** Centred dark screen, used for sign in and setup messages. */
function Gate({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top,#34414e,#1a2026_65%)] p-4">
      <div className="w-full max-w-sm rounded-3xl bg-ivory p-8 text-center shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="" className="mx-auto mb-4 h-24 w-auto rounded-2xl" />
        <h1 className="mb-4 font-serif text-3xl">Dua Fits admin</h1>
        {children}
      </div>
    </div>
  );
}

const messages: Record<string, string> = {
  wrong: "Sign-in failed. Check the password.", added: "Product added.", saved: "Saved.", deleted: "Product deleted.",
  invalid: "Enter a name, a whole price, and upload an image or paste an https:// link.",
  file: "Use a JPG, PNG or WebP image up to 4 MB.", upload: "Upload failed. Check UPLOADTHING_TOKEN and try again.",
};
type Order = { id: number; name: string; phone: string; address: string; payment: string; total_pkr: number; created_at: Date; status: string;
  items: { name: string; size: string; qty: number }[] };

async function Admin({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  await connection();
  const { m = "" } = await searchParams;
  const note = messages[m] && (
    <p role="status" className="mb-5 rounded-xl border-l-4 border-sand bg-white px-4 py-3 text-sm font-semibold shadow">{messages[m]}</p>
  );
  if ((process.env.ADMIN_PASSWORD?.length ?? 0) < 12) return (
    <Gate><p>Admin is not set up. Add ADMIN_PASSWORD (at least 12 characters) to .env.local, then restart the server.</p></Gate>
  );
  if (!(await isAdmin())) return (
    <Gate>
      <form action={login} className="space-y-3">
        {note}
        <input type="password" name="password" required autoFocus aria-label="Password" placeholder="Admin password" className={field} />
        <button className={`${button} w-full`}>Sign in</button>
      </form>
    </Gate>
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
    return <Gate><p>Database not reachable. Check DATABASE_URL in .env.local (it must be a Neon connection string), then open /api/health.</p></Gate>;
  }
  const sales = orders.filter((o) => o.status !== "cancelled").reduce((n, o) => n + o.total_pkr, 0);
  const stats = [["Orders", orders.length], ["New orders", orders.filter((o) => o.status === "new").length],
    ["Order value", `Rs ${sales.toLocaleString("en-PK")}`], ["Products", products.length]];
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="bg-ink p-4 text-ivory lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:p-6">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="" className="h-14 w-auto rounded-xl ring-1 ring-sand/40" />
          <p className="font-serif text-2xl">Dua Fits</p>
        </div>
        <nav aria-label="Admin" className="mt-4 flex gap-1 overflow-x-auto lg:mt-8 lg:flex-col">
          <a href="#overview" className={link}>Overview</a>
          <a href="#orders" className={link}>Orders</a>
          <a href="#add" className={link}>Add product</a>
          <a href="#products" className={link}>Products</a>
          <a href="/" className={link}>View store ↗</a>
        </nav>
        <form action={logout} className="mt-3 lg:mt-auto">
          <button className="w-full rounded-xl border border-sand/50 px-4 py-2 text-sm font-semibold hover:bg-sand hover:text-ink">Sign out</button>
        </form>
      </aside>

      <div className="space-y-10 p-4 sm:p-8">
        <section id="overview">
          {note}
          <div className="mb-6 rounded-3xl bg-gradient-to-br from-ink to-[#3a4753] p-6 text-ivory shadow-xl sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">Dashboard</p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl">Welcome back</h1>
            <p className="mt-2 text-sm opacity-80">Manage your orders and products in one place.</p>
          </div>
          <dl className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className={`${card} border-t-4 border-sand`}>
                <dt className="text-xs font-semibold uppercase tracking-widest text-charcoal/60">{label}</dt>
                <dd className="mt-2 font-serif text-3xl sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-charcoal/70">Order figures cover the latest 100 orders.</p>
        </section>

        <section id="orders">
          <h2 className="mb-4 font-serif text-3xl">Orders</h2>
          {!orders.length && <p className={card}>No orders yet. New orders will appear here.</p>}
          <ul className="grid gap-4 xl:grid-cols-2">
            {orders.map((o) => (
              <li key={o.id} className={`${card} flex flex-col gap-3 break-words`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-serif text-2xl">{o.name}</p>
                    <p className="text-xs text-charcoal/60">#{o.id} · {new Date(o.created_at).toLocaleString("en-PK", { timeZone: "Asia/Karachi" })}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${tones[o.status] ?? ""}`}>{o.status}</span>
                </div>
                <p className="text-sm">{o.phone}<br />{o.address}</p>
                <ul className="rounded-xl bg-ivory/50 p-3 text-sm">
                  {o.items.map((i, n) => <li key={n}>{i.qty} × {i.name} ({i.size || "no size"})</li>)}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold">Rs {o.total_pkr.toLocaleString("en-PK")} <span className="text-xs text-charcoal/60">{o.payment.toUpperCase()}</span></p>
                  <form action={setStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <select key={o.status} name="status" defaultValue={o.status} aria-label="Order status" className="rounded-lg border border-ink/15 bg-white px-2 text-sm">
                      {Object.keys(tones).map((v) => <option key={v}>{v}</option>)}
                    </select>
                    <button className={small}>Update</button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="add" className={card}>
          <h2 className="font-serif text-3xl">Add product</h2>
          <form action={addProduct} className="mt-4 grid gap-3 sm:grid-cols-2">
        <input name="name" required aria-label="Name" placeholder="Name" className={field} />
        <input name="price" type="number" min="1" step="1" required aria-label="Price in rupees" placeholder="Price (Rs)" className={field} />
        <select name="category" aria-label="Category" className={field}>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <label className="text-sm">Upload image (JPG, PNG or WebP, up to 4 MB)
          <input name="file" type="file" accept="image/jpeg,image/png,image/webp" className={field} />
        </label>
        <input name="image" type="url" aria-label="Image link" placeholder="Or paste an image link (https://…)" className={field} />
        <button className={`${button} sm:col-span-2`}>Add product</button>
      </form>
        </section>

        <section id="products">
          <h2 className="mb-4 font-serif text-3xl">Products</h2>
          {!products.length && <p className={card}>No products in the database yet. The store is showing built-in samples.</p>}
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-4">
            {products.map((p) => (
              <li key={p.id} className="group overflow-hidden rounded-2xl bg-white/80 shadow-lg shadow-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
                <a href={`/products/${p.id}`} className="block aspect-[4/5] overflow-hidden bg-charcoal">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image_url} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                </a>
                <div className="space-y-3 p-4">
                  <p className="font-serif text-xl">{p.name}</p>
                  <form action={updatePrice} className="flex gap-2">
                    <input type="hidden" name="id" value={p.id} />
                    <input name="price" type="number" min="1" key={p.price_pkr} defaultValue={p.price_pkr} aria-label={`Price of ${p.name}`} className="w-full min-w-0 rounded-lg border border-ink/15 px-3 text-sm" />
                    <button className={small}>Save</button>
                  </form>
                  <details>
                    <summary className="cursor-pointer text-xs font-semibold text-red-800">Delete</summary>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={p.id} />
                      <button className="mt-2 w-full rounded-lg bg-red-800 py-2 text-xs font-semibold text-white">Yes, delete</button>
                    </form>
                  </details>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default function Page({ searchParams }: PageProps<"/admin">) {
  return (
    <main>
      <Suspense fallback={<p className="p-8">Loading…</p>}><Admin searchParams={searchParams as Promise<{ m?: string }>} /></Suspense>
    </main>
  );
}
