"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "./icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** SAMPLE TEXT ONLY: replace with real customer reviews before launch. */
const reviews = [
  { name: "Sample customer 1", item: "Two-piece suit", text: "Sample review about the fit of a suit." },
  { name: "Sample customer 2", item: "Formal shirt", text: "Sample review about the fabric of a shirt." },
  { name: "Sample customer 3", item: "Blazer", text: "Sample review about wearing a blazer to an event." },
  { name: "Sample customer 4", item: "Dress trousers", text: "Sample review about the length and comfort of trousers." },
];

const arrow = "border border-ink/20 p-2 transition-colors hover:bg-ink hover:text-ivory";

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-card]", {
        y: 50, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    });
  }, { scope: root });

  const scroll = (direction: number) => {
    const el = track.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8 });
  };

  return (
    <section ref={root} id="reviews" aria-labelledby="reviews-title" className="scroll-mt-24 bg-sand/30 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 id="reviews-title" className="font-serif text-4xl sm:text-5xl">Customer reviews</h2>
            <p className="mt-2 text-sm text-charcoal/70">Sample reviews for preview.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous reviews" className={arrow}><ChevronLeft /></button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next reviews" className={arrow}><ChevronRight /></button>
          </div>
        </div>

        <ul ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {reviews.map((r) => (
            <li key={r.name} data-card className="w-[85%] shrink-0 snap-start bg-ivory p-8 sm:w-[45%] lg:w-[32%]">
              <blockquote className="font-serif text-2xl">{r.text}</blockquote>
              <p className="mt-6 text-sm font-semibold">{r.name}</p>
              <p className="text-xs uppercase tracking-widest text-charcoal/60">{r.item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
