"use client";

import Link from "next/link";
import { rupees } from "@/lib/format";
import { setQty, useBag } from "@/lib/store";
import { primary } from "./ui";

export default function Bag() {
  const bag = useBag();
  if (!bag.length) {
    return <p className="mt-6">Your bag is empty. <Link href="/shop" className="underline">Continue shopping</Link></p>;
  }
  return (
    <div className="mt-8 max-w-3xl">
      <ul className="divide-y divide-ink/10">
        {bag.map((item, i) => (
          <li key={`${item.slug}-${item.size}`} className="flex gap-4 py-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" className="h-28 w-22 object-cover" />
            <div className="min-w-0 flex-1">
              <Link href={`/product/${item.slug}`} className="font-serif text-xl">{item.name}</Link>
              {item.size && <p className="text-xs">Size {item.size}</p>}
              <p className="mt-1 text-sm font-semibold">{rupees(item.price)}</p>
              <div className="mt-2 flex items-center gap-3 text-sm">
                <button type="button" aria-label={`Decrease ${item.name}`} className="border border-ink/20 px-3 py-1" onClick={() => setQty(i, item.qty - 1)}>−</button>
                <span>{item.qty}</span>
                <button type="button" aria-label={`Increase ${item.name}`} className="border border-ink/20 px-3 py-1" onClick={() => setQty(i, item.qty + 1)}>+</button>
                <button type="button" className="ml-2 text-xs underline" onClick={() => setQty(i, 0)}>Remove</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex justify-between text-lg font-semibold">
        <span>Total</span><span>{rupees(bag.reduce((sum, b) => sum + b.price * b.qty, 0))}</span>
      </p>
      <p className="mt-1 text-sm text-charcoal/70">Free delivery across Pakistan.</p>
      <Link href="/checkout" className={`${primary} mt-6 w-full`}>Checkout</Link>
    </div>
  );
}
