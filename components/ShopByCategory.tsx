"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { placeholder } from "@/lib/placeholder-images";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categories = [
  { slug: "belts", name: "Belts", image: placeholder.belt, order: "lg:order-1" },
  { slug: "shirts", name: "Shirts", image: placeholder.shirt, order: "lg:order-2" },
  { slug: "blazers", name: "Blazers", image: placeholder.party, order: "lg:order-4" },
  { slug: "suits", name: "Suits", image: placeholder.suit, order: "lg:order-5" },
];

export default function ShopByCategory() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-reveal]", {
        y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="shop" aria-labelledby="category-title" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="category-title" data-reveal className="mb-10 text-center font-serif text-4xl sm:text-5xl">
          Shop by category
        </h2>

        {/* Phones: photo tiles. Large screens: names around one changing photo. */}
        <ul className="grid grid-cols-2 gap-3 lg:flex lg:items-center lg:justify-between lg:gap-6">
          {categories.map((c, i) => (
            <li key={c.slug} id={c.slug} data-reveal className={`scroll-mt-28 ${c.order}`}>
              <Link href={`/shop?category=${c.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                className="relative block aspect-[3/4] overflow-hidden bg-charcoal lg:aspect-auto lg:overflow-visible lg:bg-transparent">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover lg:hidden" />
                <span className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 font-serif text-2xl text-ivory transition-opacity lg:static lg:bg-none lg:p-0 lg:text-5xl lg:text-ink ${i === active ? "" : "lg:opacity-40"}`}>
                  {c.name}
                </span>
              </Link>
            </li>
          ))}
          <li data-reveal aria-hidden="true" className="relative hidden aspect-[3/4] w-72 shrink-0 overflow-hidden bg-charcoal lg:order-3 lg:block">
            {categories.map((c, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={c.slug} src={c.image} alt="" loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
            ))}
          </li>
        </ul>
      </div>
    </section>
  );
}
