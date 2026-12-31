"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wide } from "@/lib/placeholder-images";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const title = ["Find", "your", "next", "suit"];
const button = "px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors";

export default function CollectionBanner() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "power4.out" },
        scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
      })
        .from("[data-word]", { yPercent: 110, duration: 1, stagger: 0.1 })
        .from("[data-fade]", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.12 }, 0.5);

      gsap.fromTo("[data-bg]", { yPercent: -8 }, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    // On devices with a mouse, the photo drifts a little with the pointer.
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
      const el = root.current!;
      const moveX = gsap.quickTo("[data-bg]", "x", { duration: 0.8, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const box = el.getBoundingClientRect();
        moveX(((e.clientX - box.left) / box.width - 0.5) * -30);
      };
      el.addEventListener("pointermove", onMove);
      return () => el.removeEventListener("pointermove", onMove);
    });
  }, { scope: root });

  return (
    <section ref={root} aria-labelledby="collection-title"
      className="relative flex h-[34rem] items-center justify-center overflow-hidden bg-charcoal px-6 text-center text-ivory">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-bg src={wide.suit} alt="" loading="lazy"
        className="absolute -top-[10%] -left-5 h-[120%] w-[calc(100%+2.5rem)] max-w-none object-cover" />
      <div className="absolute inset-0 bg-ink/50" />

      <div className="relative">
        <h2 id="collection-title" aria-label={title.join(" ")} className="font-serif text-5xl sm:text-7xl">
          {title.map((word) => (
            <span key={word} aria-hidden="true" className="mx-2 inline-block overflow-hidden pb-2 align-bottom">
              <span data-word className="inline-block">{word}</span>
            </span>
          ))}
        </h2>
        <p data-fade className="mt-3 text-sm text-ivory/85">Formal wear for work, weddings and evenings.</p>
        <div data-fade className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#shop" className={`${button} bg-ivory text-ink hover:bg-sand`}>Shop by category</a>
          <a href="#new-arrivals" className={`${button} border border-ivory hover:bg-ivory hover:text-ink`}>New arrivals</a>
        </div>
      </div>
    </section>
  );
}
