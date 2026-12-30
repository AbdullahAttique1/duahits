"use client";

import { useRef } from "react";
import { photoHref } from "@/lib/photo-links";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { placeholder, portraits, wide } from "@/lib/placeholder-images";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Different sizes and offsets give the staggered look from the design. */
const photos = [
  { src: wide.tailoring, place: "aspect-square sm:mt-8" },
  { src: portraits.menu, place: "aspect-square w-4/5 justify-self-center" },
  { src: portraits.evening, place: "aspect-[5/6]" },
  { src: placeholder.wedding, place: "aspect-square w-4/5 justify-self-center sm:mt-16" },
];

export default function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-shot]", {
        y: 80, autoAlpha: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="gallery-title" className="px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <h2 id="gallery-title" className="mb-10 text-center font-serif text-4xl uppercase tracking-[0.18em] sm:text-5xl">Dua Fits</h2>
        <ul className="grid grid-cols-2 items-start gap-4 sm:grid-cols-4 sm:gap-6">
          {photos.map((p) => (
            <li key={p.src} data-shot className={`group overflow-hidden bg-charcoal ${p.place}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <Link href={photoHref(p.src)} aria-label="View product" className="block h-full">
                <img src={p.src} alt="" loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
