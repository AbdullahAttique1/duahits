"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Product } from "@/lib/products";
import { isComingSoon } from "@/lib/availability";
import { addToCart, save, useList } from "@/lib/store";

gsap.registerPlugin(useGSAP);

const suitSizes = ["36", "38", "40", "42", "44", "46"];
const sizes: Record<string, string[]> = {
  Suits: suitSizes, Blazers: suitSizes, Shirts: ["S", "M", "L", "XL"],
  Belts: ["32", "34", "36", "38"], Trousers: ["30", "32", "34", "36", "38"],
};

/** Sample text: replace with real product details. */
const about: Record<string, string> = {
  Suits: "A tailored suit with a clean shoulder and a neat line, made for offices, weddings and dinners.",
  Blazers: "A structured blazer that dresses up trousers or dark jeans with very little effort.",
  Shirts: "A crisp formal shirt with a firm collar that stays sharp through a long day.",
  Belts: "A smooth belt with a simple buckle to finish a formal outfit.",
  Trousers: "Slim dress trousers with a flat front and a comfortable waist.",
};

const info = [
  ["Fabric and care", "Dry clean for suits and blazers. Wash shirts cold and iron while slightly damp."],
  ["Delivery", "Usually 3 to 5 working days. Free across Pakistan."],
  ["Returns", "Exchange or return unworn items with tags within 14 days."],
];

const price = new Intl.NumberFormat("en-PK");
const button = "border border-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors";

export default function ProductView({ product, related }: { product: Product; related: Product[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [photo, setPhoto] = useState(product.image);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const wishlist = useList("wishlist");
  const saved = wishlist.some((i) => i.id === product.id);
  const item = { id: product.id, name: product.name, price: product.price, image: product.image, size, qty };
  const photos = [...new Set([product.image, ...(product.images ?? [])])];

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-main]", { clipPath: "inset(100% 0% 0% 0%)", duration: 0.9, ease: "power4.inOut", clearProps: "clipPath" });
      gsap.from("[data-detail]", { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.07, delay: 0.2, ease: "power3.out" });
    });
  }, { scope: root });

  return (
    <div ref={root}>
      <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-charcoal/60">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/shop" className="hover:underline">Shop</Link> /{" "}
        <Link href={`/shop?c=${product.category}`} className="hover:underline">{product.category}</Link>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-14">
        <div className="md:sticky md:top-28 md:self-start">
          <div data-main className="aspect-[3/4] overflow-hidden bg-ink/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt={product.name} referrerPolicy="no-referrer" className="h-full w-full object-cover object-top" />
          </div>
          {photos.length > 1 && (
            <div className="mt-3 flex gap-3">
              {photos.map((src, i) => (
                <button key={src} type="button" onClick={() => setPhoto(src)} aria-label={`Show photo ${i + 1}`}
                  aria-pressed={src === photo} className={`aspect-square w-20 overflow-hidden border-2 ${src === photo ? "border-ink" : "border-transparent"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 data-detail className="font-serif text-4xl sm:text-5xl">{product.name}</h1>
          <p data-detail className="mt-3 text-xl font-semibold">Rs {price.format(product.price)}</p>
          <p data-detail className="mt-4 text-sm text-charcoal/80">{about[product.category] ?? "A formal essential from Dua Fits."}</p>

          <fieldset data-detail className="mt-6">
            <legend className="mb-2 text-xs uppercase tracking-widest">Size</legend>
            <div className="flex flex-wrap gap-2">
              {(sizes[product.category] ?? ["One size"]).map((s) => (
                <button key={s} type="button" aria-pressed={s === size} onClick={() => { setSize(s); setNote(""); }}
                  className={`min-w-12 border px-4 py-2 text-sm ${s === size ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"}`}>{s}</button>
              ))}
            </div>
          </fieldset>

          <div data-detail className="mt-6 flex gap-3">
            <div className="flex items-center border border-ink/20">
              <button type="button" aria-label="Decrease quantity" className="px-4 py-3" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span aria-live="polite" className="w-6 text-center text-sm">{qty}</span>
              <button type="button" aria-label="Increase quantity" className="px-4 py-3" onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
            </div>
            <button type="button" disabled={isComingSoon(product.category)} className={`${button} flex-1 bg-ink text-ivory hover:bg-charcoal disabled:opacity-60`} onClick={() => {
              if (size) addToCart(item);
              setNote(size ? "Added to your bag." : "Please choose a size first.");
            }}>{isComingSoon(product.category) ? "Coming soon" : "Add to bag"}</button>
          </div>
          <button data-detail type="button" className={`${button} mt-3 w-full`} aria-pressed={saved}
            onClick={() => save("wishlist", saved ? wishlist.filter((i) => i.id !== product.id) : [...wishlist, item])}>
            {saved ? "Remove from wishlist" : "Save to wishlist"}
          </button>
          <p role="status" className="mt-3 min-h-5 text-sm">{note}</p>
          <Link href="/cart" className="text-sm underline">View bag</Link>

          <div data-detail className="mt-8 border-t border-ink/15">
            {info.map(([title, text]) => (
              <details key={title} name="info" className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none justify-between py-4 font-serif text-xl [&::-webkit-details-marker]:hidden">
                  {title}<span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-sm text-charcoal/80">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="mt-20">
        <h2 id="related-title" className="mb-8 font-serif text-3xl sm:text-4xl">You may also like</h2>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {related.map((p) => (
            <li key={p.id}>
              <Link href={`/products/${p.id}`} className="group block">
                <span className="block aspect-[3/4] overflow-hidden bg-ink/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                </span>
                <h3 className="mt-3 font-serif text-xl">{p.name}</h3>
                <p className="text-sm font-semibold">Rs {price.format(p.price)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
