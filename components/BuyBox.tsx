"use client";

import { useState } from "react";
import Link from "next/link";
import { addToBag, toggleWish, useWishlist } from "@/lib/store";
import { primary } from "./ui";

type Item = { slug: string; name: string; image: string; price: number; sizes: string[] };

export default function BuyBox({ product }: { product: Item }) {
  const { slug, name, image, price, sizes } = product;
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState<"" | "size" | "added">("");
  const wished = useWishlist().some((w) => w.slug === slug);

  const add = () => {
    if (sizes.length && !size) return setNote("size");
    addToBag({ slug, name, image, price, size, qty });
    setNote("added");
  };

  return (
    <div>
      {sizes.length > 0 && (
        <fieldset className="mt-6">
          <legend className="mb-2 text-xs uppercase tracking-widest">Size</legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button key={s} type="button" aria-pressed={s === size} onClick={() => { setSize(s); setNote(""); }}
                className={`border px-4 py-2 text-xs font-semibold ${s === size ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"}`}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <div className="mt-6 flex gap-3">
        <div className="flex items-center border border-ink/20">
          <button type="button" aria-label="Decrease quantity" className="px-4 py-3" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
          <span aria-live="polite" className="w-6 text-center text-sm">{qty}</span>
          <button type="button" aria-label="Increase quantity" className="px-4 py-3" onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
        </div>
        <button type="button" onClick={add} className={`${primary} flex-1`}>Add to bag</button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm">
        {note === "size" && "Please choose a size first."}
        {note === "added" && <>Added. <Link href="/cart" className="font-semibold underline">View bag</Link></>}
      </p>
      <button type="button" aria-pressed={wished} onClick={() => toggleWish({ slug, name, image, price })}
        className="border-b border-ink py-1 text-xs font-semibold uppercase tracking-widest">
        {wished ? "Saved to wishlist ✓" : "Save to wishlist"}
      </button>
    </div>
  );
}
