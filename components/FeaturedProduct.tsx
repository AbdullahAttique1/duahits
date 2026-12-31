"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { rupees } from "@/lib/format";
import BuyBox from "./BuyBox";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Item = { slug: string; name: string; image: string; price: number; description: string; sizes: string[] };

export default function FeaturedProduct({ item }: { item: Item }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Each photo wipes open as it reaches the screen.
      gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((shot) => {
        gsap.timeline({ scrollTrigger: { trigger: shot, start: "top 85%", once: true } })
          .fromTo(shot, { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power4.inOut" })
          .from(shot.querySelector("img"), { scale: 1.3, duration: 1.3, ease: "power3.out" }, 0.15);
      });
      gsap.from("[data-detail]", {
        y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="featured" aria-labelledby="featured-title" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div data-shot className="aspect-[3/4] overflow-hidden bg-charcoal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover object-top" />
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 data-detail id="featured-title" className="font-serif text-4xl sm:text-5xl">{item.name}</h2>
          <p data-detail className="mt-3 text-lg font-semibold">{rupees(item.price)}</p>
          <p data-detail className="mt-4 text-sm text-charcoal/80">{item.description}</p>

          <div data-detail>
            <BuyBox product={item} />
            <Link href={`/product/${item.slug}`} className="mt-4 block text-sm underline">View product</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
