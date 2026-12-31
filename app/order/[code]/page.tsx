import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { connection } from "next/server";
import ClearBag from "@/components/ClearBag";
import SiteShell from "@/components/SiteShell";
import { rupees } from "@/lib/format";
import { getOrders } from "@/lib/orders";

export const metadata: Metadata = { title: "Your order | Dua Fits", robots: { index: false } };

type Props = { params: Promise<{ code: string }>; searchParams: Promise<{ new?: string }> };

// The random code is the key to this page, so no name or address is shown on it.
async function Order({ params, searchParams }: Props) {
  await connection();
  const { code } = await params;
  const [order] = process.env.DATABASE_URL ? await getOrders(code) : [];
  if (!order) notFound();

  return (
    <div className="max-w-2xl">
      {(await searchParams).new && <ClearBag code={order.code} />}
      <h1 className="font-serif text-5xl">Thank you</h1>
      <p className="mt-3">Your order code is <strong>{order.code}</strong>. Keep it to check your order later.</p>
      <p className="mt-2 text-sm">Status: <strong className="capitalize">{order.status}</strong> · {order.payment_method === "cod" ? "Pay on delivery" : order.paid ? "Payment received" : "Payment being checked"}</p>
      <ul className="mt-6 divide-y divide-ink/10 text-sm">
        {order.items.map((i, n) => (
          <li key={n} className="flex justify-between gap-3 py-3"><span>{i.name}{i.size && ` (${i.size})`} × {i.qty}</span><span>{rupees(i.price_pkr * i.qty)}</span></li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between font-semibold"><span>Total</span><span>{rupees(order.total_pkr)}</span></p>
      <Link href="/shop" className="mt-8 inline-block underline">Continue shopping</Link>
    </div>
  );
}

export default function OrderPage(props: Props) {
  return (
    <SiteShell>
      <Suspense fallback={<p className="text-sm">Loading your order…</p>}>
        <Order {...props} />
      </Suspense>
    </SiteShell>
  );
}
