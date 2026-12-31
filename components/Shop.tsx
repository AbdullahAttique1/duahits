"use client";

import Link from "next/link";
import { useState } from "react";
import { isComingSoon, label } from "@/lib/availability";
import type { Product } from "@/lib/products";

export default function Shop({ products, initial }: { products: Product[]; initial: string }) {
  const [category, setCategory] = useState(initial);
  const [query, setQuery] = useState("");
  const shown = products.filter((p) => !isComingSoon(p.category) && (category === "All" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products"
        aria-label="Search products" className="mb-4 w-full max-w-md border-b border-ink/30 bg-transparent py-3" />
      <div className="mb-8 flex flex-wrap gap-2">
        {["All", ...new Set([...products.map((p) => p.category).filter((c) => !isComingSoon(c)), "Blazers"])].map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}
            className={`border px-4 py-2 text-xs font-semibold ${c === category ? "bg-ink text-ivory" : "border-ink/20"}`}>{label(c)}</button>
        ))}
      </div>
      {!shown.length && <p>{isComingSoon(category) ? `${label(category)}: coming soon.` : "No products match. Try another search or category."}</p>}
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {shown.map((p) => (
          <li key={p.id}>
            <Link href={`/products/${p.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" referrerPolicy="no-referrer" className="aspect-[3/4] w-full object-cover object-top" />
              <h2 className="mt-3 font-serif text-xl">{p.name}</h2>
              <p className="text-sm font-semibold">Rs {p.price.toLocaleString("en-PK")}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
