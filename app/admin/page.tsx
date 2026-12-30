import { Suspense } from "react";
import { connection } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getSql } from "@/lib/db";
import { addProduct, login, logout } from "./actions";

const field = "block w-full border border-ink/20 p-3";
const button = "bg-ink px-6 py-3 text-ivory";
const messages: Record<string, string> = {
  wrong: "Sign-in failed. Check the password.", added: "Product added.",
  invalid: "Enter a name, a whole price and an image link starting with https://.",
};
type Order = { id: number; name: string; phone: string; address: string; payment: string; total_pkr: number; created_at: Date;
  items: { name: string; size: string; qty: number }[] };

async function Admin({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  await connection();
  const { m = "" } = await searchParams;
  const note = <p role="status" className="my-4">{messages[m]}</p>;
  if (!(await isAdmin())) return (
    <form action={login} className="max-w-sm">
      {note}
      <input type="password" name="password" required aria-label="Password" placeholder="Admin password" className={field} />
      <button className={`${button} mt-3`}>Sign in</button>
    </form>
  );
  const sql = getSql();
  const categories = await sql`SELECT id, name FROM categories ORDER BY name`;
  const orders = (await sql`SELECT * FROM orders ORDER BY id DESC LIMIT 100`) as Order[];
  return (
    <>
      <form action={logout}><button className="underline">Sign out</button></form>
      {note}
      <h2 className="font-serif text-3xl">Add product</h2>
      <form action={addProduct} className="mt-4 max-w-md space-y-3">
        <input name="name" required aria-label="Name" placeholder="Name" className={field} />
        <input name="price" type="number" min="1" step="1" required aria-label="Price in rupees" placeholder="Price (Rs)" className={field} />
        <select name="category" aria-label="Category" className={field}>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input name="image" type="url" required aria-label="Image link" placeholder="Image link (https://…)" className={field} />
        <button className={button}>Add product</button>
      </form>
      <h2 className="mt-12 font-serif text-3xl">Latest orders</h2>
      {!orders.length && <p>No orders yet.</p>}
      <ul className="divide-y divide-ink/10">
        {orders.map((o) => (
          <li key={o.id} className="py-4 break-words">
            <p className="font-semibold">#{o.id} · {o.name} · Rs {o.total_pkr.toLocaleString("en-PK")} · {o.payment.toUpperCase()}</p>
            <p>{o.phone}, {o.address}</p>
            <p>{o.items.map((i) => `${i.qty} × ${i.name} (${i.size || "no size"})`).join(", ")}</p>
            <p className="text-sm">{new Date(o.created_at).toLocaleString("en-PK", { timeZone: "Asia/Karachi" })}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Page({ searchParams }: PageProps<"/admin">) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 font-serif text-4xl">Dua Fits admin</h1>
      <Suspense fallback={<p>Loading…</p>}><Admin searchParams={searchParams as Promise<{ m?: string }>} /></Suspense>
    </main>
  );
}
