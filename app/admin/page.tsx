import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { connection } from "next/server";
import { deleteProduct, logout, updateOrder } from "@/app/actions/admin";
import { DeleteButton, LoginForm, ProductForm } from "@/components/AdminForms";
import { adminReady, isAdmin } from "@/lib/auth";
import { rupees } from "@/lib/format";
import { getOrders, statuses, type Order } from "@/lib/orders";
import { getCatalogue } from "@/lib/products";

export const metadata: Metadata = { title: "Admin | Dua Fits", robots: { index: false } };

const when = new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi" });

async function Admin() {
  await connection();
  if (!adminReady()) return <p className="mt-6">Set ADMIN_PASSWORD (at least 8 characters) in your environment, then reload.</p>;
  if (!(await isAdmin())) return <LoginForm />;

  const { products, isSample } = await getCatalogue();
  let orders: Order[] = [];
  let problem = "";
  try {
    orders = await getOrders();
  } catch (error) {
    console.error(error);
    problem = "Could not load orders. Set DATABASE_URL and run db/schema.sql in Neon.";
  }

  return (
    <>
      <form action={logout}><button type="submit" className="mt-2 text-xs underline">Log out</button></form>

      <section className="mt-10">
        <h2 className="font-serif text-3xl">Orders ({orders.length})</h2>
        {problem && <p className="mt-3 text-sm font-semibold">{problem}</p>}
        {!problem && !orders.length && <p className="mt-3 text-sm">No orders yet.</p>}
        <ul className="mt-4 space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="border border-ink/15 p-4 text-sm">
              <p className="font-semibold">{o.code} · {rupees(o.total_pkr)} · {when.format(new Date(o.created_at))}</p>
              <p className="mt-1">{o.customer_name}, <a href={`tel:${o.phone}`} className="underline">{o.phone}</a>, {o.address}, {o.city}</p>
              <p className="mt-1">{o.payment_method === "cod" ? "Cash on delivery" : `${o.payment_method} · transaction ${o.txn_id}`}</p>
              <ul className="mt-2 list-disc pl-5">
                {o.items.map((i, n) => <li key={n}>{i.name}{i.size && ` (${i.size})`} × {i.qty}</li>)}
              </ul>
              <form action={updateOrder} className="mt-3 flex flex-wrap items-center gap-3">
                <input type="hidden" name="id" value={o.id} />
                <select key={o.status} name="status" defaultValue={o.status} aria-label="Status" className="border border-ink/25 px-2 py-1">
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
                <label className="flex items-center gap-1"><input key={String(o.paid)} type="checkbox" name="paid" defaultChecked={o.paid} />Paid</label>
                <button type="submit" className="border border-ink px-3 py-1 text-xs font-semibold uppercase">Update</button>
              </form>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 font-serif text-3xl">Add a product</h2>
        <ProductForm />
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-3xl">Products ({isSample ? 0 : products.length})</h2>
        {isSample ? <p className="mt-3 text-sm">No products yet. The shop shows samples until you add one.</p> : (
          <ul className="mt-4 divide-y divide-ink/10">
            {products.map((p) => (
              <li key={p.id} className="flex items-center gap-4 py-3 text-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" className="h-16 w-12 object-cover" />
                <span className="min-w-0 flex-1">{p.name} · {rupees(p.price)}</span>
                <Link href={`/admin/products/${p.id}`} className="text-xs underline">Edit</Link>
                <form action={deleteProduct}><input type="hidden" name="id" value={p.id} /><DeleteButton name={p.name} /></form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Link href="/" className="text-xs uppercase tracking-widest underline">View shop</Link>
      <h1 className="mt-3 font-serif text-5xl">Admin</h1>
      <Suspense fallback={<p className="mt-6 text-sm">Loading…</p>}>
        <Admin />
      </Suspense>
    </main>
  );
}
