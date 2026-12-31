import { getSql } from "@/lib/db";
import { setStatus } from "../actions";
import Shell, { card, small, tones } from "../Shell";

type Order = { id: number; name: string; phone: string; address: string; payment: string; total_pkr: number; created_at: Date; status: string;
  items: { name: string; size: string; qty: number }[] };

async function load() {
  const orders = (await getSql()`SELECT * FROM orders ORDER BY id DESC LIMIT 100`) as Order[];
  return (
    <>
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
    </>
  );
}

export default function Page({ searchParams }: PageProps<"/admin/orders">) {
  return <Shell title="Orders" searchParams={searchParams as Promise<{ m?: string }>} load={load} />;
}
