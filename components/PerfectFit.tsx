"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { placeholder, portraits } from "@/lib/placeholder-images";
import { productHref } from "@/lib/slug";
import { ArrowUpRight } from "./icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Sample products and prices: replace with real stock. */
const blazers = [
  { name: "Black Evening Blazer", price: 11500, image: placeholder.party },
  { name: "Camel Overcoat Blazer", price: 14500, image: placeholder.coat },
];

const price = new Intl.NumberFormat("en-PK");

export default function PerfectFit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      })
        .from("[data-title]", { y: 30, autoAlpha: 0, duration: 0.7 })
        .fromTo("[data-frame]", { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, stagger: 0.15, ease: "power4.inOut" }, 0.1)
        .from("[data-info]", { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.15 }, 0.7);
    });
  }, { scope: root });

  return (
    <section ref={root} id="perfect-fit" aria-labelledby="fit-title" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 id="fit-title" data-title className="mb-8 font-serif text-4xl sm:text-5xl">Your perfect-fit blazer</h2>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          <li className="col-span-2 lg:col-span-1">
            <a href="/shop?c=Blazers" data-frame className="group relative block aspect-[3/4] overflow-hidden bg-charcoal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={portraits.formal} alt="" loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/80 to-transparent p-5 pt-16 font-serif text-2xl text-ivory">
                Shop blazers <ArrowUpRight />
              </span>
            </a>
          </li>
          {blazers.map((b) => (
            <li key={b.name}>
              <Link href={productHref(b.name)} className="group block">
              <div data-frame className="aspect-[3/4] overflow-hidden bg-charcoal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image} alt={b.name} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div data-info>
                <h3 className="mt-3 font-serif text-xl">{b.name}</h3>
                <p className="mt-1 text-sm font-semibold">Rs {price.format(b.price)}</p>
              </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
