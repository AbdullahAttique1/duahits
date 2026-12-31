"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isComingSoon, label } from "@/lib/availability";
import { pexelsProducts } from "@/lib/pexels-products";
import { placeholder } from "@/lib/placeholder-images";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categories = [
  { slug: "suits", name: "Suits", image: placeholder.suit },
  { slug: "shirts", name: "Shirts", image: pexelsProducts[0].image },
  { slug: "pants", name: "Trousers", image: pexelsProducts[6].image },
  { slug: "belts", name: "Belts", image: pexelsProducts[10].image },
  { slug: "blazers", name: "Blazers", image: placeholder.party },
];

export default function ShopByCategory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%", once: true } })
        .from("[data-reveal]", { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" })
        .from("[data-circle]", { scale: 0.6, duration: 0.8, stagger: 0.1, ease: "back.out(1.6)" }, 0.15);
    });
  }, { scope: root });

  return (
    <section ref={root} id="shop" aria-labelledby="category-title" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="category-title" data-reveal className="mb-10 text-center font-serif text-4xl sm:text-5xl">
          Shop by category
        </h2>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-5 lg:gap-8">
          {categories.map((c) => (
            <li key={c.slug} id={c.slug} data-reveal className="scroll-mt-28">
              <Link href={`/shop?c=${c.name}`} className="group flex flex-col items-center gap-4">
                <span data-circle className="block aspect-square w-full max-w-64 rounded-full border border-ink/20 p-2 transition-colors duration-300 group-hover:border-ink group-focus-visible:border-ink">
                  <span className="relative block h-full w-full overflow-hidden rounded-full bg-charcoal">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                  </span>
                </span>
                <span className="font-serif text-2xl sm:text-3xl">{label(c.name)}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/60 group-hover:text-ink">{isComingSoon(c.name) ? "Coming soon" : "Shop now"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
