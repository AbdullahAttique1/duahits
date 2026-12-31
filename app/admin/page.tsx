import Link from "next/link";
import { getSql } from "@/lib/db";
import Shell, { card } from "./Shell";

async function load() {
  const sql = getSql();
  const [o] = await sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status = 'new')::int AS fresh,
    COALESCE(SUM(total_pkr) FILTER (WHERE status <> 'cancelled'), 0)::int AS value FROM orders`;
  const [p] = await sql`SELECT COUNT(*)::int AS total FROM products`;
  const stats = [["Orders", o.total, "/admin/orders"], ["New orders", o.fresh, "/admin/orders"],
    ["Order value", `Rs ${o.value.toLocaleString("en-PK")}`, "/admin/orders"], ["Products", p.total, "/admin/products"]];
  return (
    <ul className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {stats.map(([label, value, href]) => (
        <li key={label}>
          <Link href={href} className={`${card} block border-t-4 border-sand`}>
            <span className="block text-xs font-semibold uppercase tracking-widest text-charcoal/60">{label}</span>
            <span className="mt-2 block font-serif text-3xl">{value}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Page({ searchParams }: PageProps<"/admin">) {
  return <Shell title="Dashboard" searchParams={searchParams as Promise<{ m?: string }>} load={load} />;
}
