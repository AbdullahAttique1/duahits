"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "@/lib/products";
import { ChevronLeft, ChevronRight } from "./icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const price = new Intl.NumberFormat("en-PK");

export default function ProductCarousel({ products, isSample }: { products: Product[]; isSample: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-card]", {
        y: 50, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
      });
    });
  }, { scope: root });

  const scroll = (direction: number) =>
    track.current?.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div ref={root}>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 id="new-title" className="font-serif text-4xl sm:text-5xl">New arrivals</h2>
          {isSample && <p className="mt-2 text-sm text-charcoal/70">Sample products and prices for preview.</p>}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous products"
            className="border border-ink/20 p-2 transition-colors hover:bg-ink hover:text-ivory"><ChevronLeft /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next products"
            className="border border-ink/20 p-2 transition-colors hover:bg-ink hover:text-ivory"><ChevronRight /></button>
        </div>
      </div>

      <ul ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
        {products.map((p) => (
          <li key={p.id} data-card className="group w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-[calc((100%-3rem)/4)]">
            <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute top-3 left-3 bg-ivory px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-widest">New</span>
            </div>
            <p className="mt-3 text-xs uppercase tracking-widest text-charcoal/60">{p.category}</p>
            <h3 className="mt-1 font-serif text-xl">{p.name}</h3>
            <p className="mt-1 text-sm font-semibold">Rs {price.format(p.price)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
