"use client";

import Link from "next/link";
import { save, useList, type Item } from "@/lib/store";

export default function ListView({ list }: { list: "cart" | "wishlist" }) {
  const items = useList(list);
  const bag = list === "cart";
  const change = (index: number, qty: number) =>
    save(list, qty < 1 ? items.filter((_, i) => i !== index) : items.map((x, i) => (i === index ? { ...x, qty: Math.min(qty, 10) } : x)));
  if (!items.length) return <p>Nothing here yet. <Link href="/shop" className="underline">Browse the shop</Link></p>;
  return (
    <>
      <ul className="max-w-2xl divide-y divide-ink/10">
        {items.map((item: Item, i) => (
          <li key={`${item.id}-${item.size}`} className="flex gap-4 py-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" className="h-28 w-20 object-cover" />
            <div>
              <Link href={`/products/${item.id}`} className="font-serif text-xl">{item.name}</Link>
              <p className="text-sm">{bag && `${item.size} · `}Rs {item.price.toLocaleString("en-PK")}</p>
              <div className="mt-2 flex items-center gap-3">
                {bag && <>
                  <button type="button" aria-label="Decrease quantity" className="px-2" onClick={() => change(i, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button type="button" aria-label="Increase quantity" className="px-2" onClick={() => change(i, item.qty + 1)}>+</button>
                </>}
                <button type="button" className="text-sm underline" onClick={() => change(i, 0)}>Remove</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {bag && <>
        <p className="my-6 font-semibold">Total: Rs {items.reduce((n, i) => n + i.price * i.qty, 0).toLocaleString("en-PK")}</p>
        <Link href="/checkout" className="inline-block bg-ink px-6 py-3 text-ivory">Go to payment</Link>
      </>}
    </>
  );
}
