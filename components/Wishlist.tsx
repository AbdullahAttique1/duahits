"use client";

import Link from "next/link";
import { toggleWish, useWishlist } from "@/lib/store";
import ProductCard from "./ProductCard";

export default function Wishlist() {
  const list = useWishlist();
  if (!list.length) return <p className="mt-6">Nothing saved yet. <Link href="/shop" className="underline">Browse products</Link></p>;
  return (
    <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
      {list.map((item) => (
        <li key={item.slug}>
          <ProductCard product={item} />
          <button type="button" onClick={() => toggleWish(item)} className="mt-2 text-xs underline">Remove</button>
        </li>
      ))}
    </ul>
  );
}
