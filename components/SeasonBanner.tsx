"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wide } from "@/lib/placeholder-images";
import { ArrowUpRight } from "./icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const rows = ["New season collection", "Suits · Blazers · Shirts"];

export default function SeasonBanner() {
  const root = useRef<HTMLElement>(null);

  // The two lines slide in opposite directions as you scroll.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 };
      gsap.fromTo('[data-row="0"]', { xPercent: 0 }, { xPercent: -30, ease: "none", scrollTrigger });
      gsap.fromTo('[data-row="1"]', { xPercent: -30 }, { xPercent: 0, ease: "none", scrollTrigger });
      gsap.fromTo("[data-bg]", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger });
      gsap.from("[data-cta]", {
        y: 30, autoAlpha: 0, duration: 0.7,
        scrollTrigger: { trigger: root.current, start: "top 55%", once: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="season-title"
      className="relative flex h-[30rem] flex-col items-center justify-center gap-4 overflow-hidden bg-charcoal text-ivory">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-bg src={wide.coats} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/50" />
      <h2 id="season-title" className="sr-only">New season collection</h2>

      {rows.map((row, r) => (
        <div key={row} data-row={r} aria-hidden="true" className="relative flex w-max self-start whitespace-nowrap">
          {[0, 1, 2, 3, 4].map((n) => (
            <span key={n} className={`pr-12 font-serif text-5xl sm:text-7xl ${r ? "italic text-sand" : ""}`}>{row}</span>
          ))}
        </div>
      ))}

      <a data-cta href="#new-arrivals"
        className="relative mt-4 inline-flex items-center gap-3 bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-sand">
        Shop new arrivals <ArrowUpRight />
      </a>
    </section>
  );
}
