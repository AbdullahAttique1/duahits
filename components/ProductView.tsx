"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { addToCart, save, useList } from "@/lib/store";

const sizes: Record<string, string[]> = {
  Suits: ["36", "38", "40", "42", "44", "46"], Blazers: ["36", "38", "40", "42", "44", "46"],
  Shirts: ["S", "M", "L", "XL"], Belts: ["32", "34", "36", "38"],
};
const button = "border border-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]";

export default function ProductView({ product }: { product: Product }) {
  const [size, setSize] = useState("");
  const [note, setNote] = useState("");
  const wishlist = useList("wishlist");
  const saved = wishlist.some((i) => i.id === product.id);
  const item = { id: product.id, name: product.name, price: product.price, image: product.image, size, qty: 1 };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.image} alt={product.name} className="aspect-[3/4] w-full object-cover" />
      <div>
        <p className="text-lg font-semibold">Rs {product.price.toLocaleString("en-PK")}</p>
        <fieldset className="mt-6">
          <legend className="mb-2">Size</legend>
          <div className="flex flex-wrap gap-2">
            {(sizes[product.category] ?? ["One size"]).map((s) => (
              <button key={s} type="button" aria-pressed={s === size} onClick={() => { setSize(s); setNote(""); }}
                className={`border px-4 py-2 text-sm ${s === size ? "bg-ink text-ivory" : "border-ink/20"}`}>{s}</button>
            ))}
          </div>
        </fieldset>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={`${button} bg-ink text-ivory`} onClick={() => {
            if (size) addToCart(item);
            setNote(size ? "Added to your bag." : "Please choose a size first.");
          }}>Add to bag</button>
          <button type="button" className={button} aria-pressed={saved}
            onClick={() => save("wishlist", saved ? wishlist.filter((i) => i.id !== product.id) : [...wishlist, item])}>
            {saved ? "Remove from wishlist" : "Save to wishlist"}
          </button>
        </div>
        <p role="status" className="mt-3 min-h-5">{note}</p>
        <Link href="/cart" className="underline">View bag</Link>
      </div>
    </div>
  );
}
