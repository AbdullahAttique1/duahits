"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { photoHref } from "@/lib/photo-links";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { heroSlides } from "@/lib/hero-slides";
import { ArrowUpRight } from "./icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SECONDS_PER_SLIDE = 6;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[active];

  // Text reveal and slow image zoom each time the slide changes.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from("[data-line]", { yPercent: 110, duration: 1, stagger: 0.12 }, 0.15)
        .from("[data-fade]", { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, 0.4);
      gsap.fromTo(`[data-slide="${active}"] img`, { scale: 1.12 },
        { scale: 1, duration: SECONDS_PER_SLIDE + 1, ease: "power1.out" });
    });
  }, { scope: root, dependencies: [active], revertOnUpdate: true });

  // Gentle parallax while scrolling away.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to("[data-media]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
  }, { scope: root });

  // The progress bar is the slide timer. No autoplay for reduced motion.
  const progress = useRef<gsap.core.Tween | null>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      progress.current = gsap.fromTo(`[data-progress="${active}"]`, { scaleX: 0 }, {
        scaleX: 1,
        duration: SECONDS_PER_SLIDE,
        ease: "none",
        onComplete: () => setActive((i) => (i + 1) % heroSlides.length),
      });
    });
  }, { scope: root, dependencies: [active], revertOnUpdate: true });

  useGSAP(() => {
    progress.current?.paused(paused);
  }, { dependencies: [paused, active] });

  return (
    <section ref={root} aria-roledescription="carousel" aria-label="Featured collections"
      style={{ backgroundColor: slide.background }}
      className={`relative h-[calc(100svh-2.5rem)] min-h-[36rem] overflow-hidden transition-colors duration-1000 ${
        slide.light ? "text-ink" : "text-ivory"
      }`}>
      <div data-media className="absolute inset-0">
        {heroSlides.map((s, i) => (
          <div key={s.image} data-slide={i} style={{ backgroundColor: s.background }}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            {/* Full screen on phones, right half on larger screens. */}
            <div className="absolute inset-x-0 top-20 bottom-0 overflow-hidden md:top-[5.5rem] md:left-[48%]">
              <Image src={s.image} alt="" fill preload={i === 0} sizes="(max-width: 767px) 100vw, 52vw"
                className="object-cover object-top" />
              <div className="absolute inset-x-0 top-0 h-12"
                style={{ background: `linear-gradient(to bottom, ${s.background}, transparent)` }} />
              <div className="absolute inset-y-0 left-0 hidden w-32 md:block"
                style={{ background: `linear-gradient(to right, ${s.background}, transparent)` }} />
              <Link href={photoHref(s.image)} aria-label="View this product" tabIndex={i === active ? 0 : -1} className="absolute inset-0" />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-3/4 md:hidden"
              style={{ background: `linear-gradient(to top, ${s.background} 52%, transparent)` }} />
          </div>
        ))}
      </div>

      <div className="pointer-events-none relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 md:justify-center md:pb-0">
        <div key={active} className="max-w-md">
          <p data-fade className={`mb-4 text-xs font-semibold uppercase tracking-[0.3em] ${slide.light ? "text-charcoal" : "text-sand"}`}>{slide.eyebrow}</p>
          <h1 className="font-serif text-5xl leading-none font-medium lg:text-7xl">
            {slide.title.map((line) => (
              <span key={line} className="block overflow-hidden pb-2">
                <span data-line className="block">{line} </span>
              </span>
            ))}
          </h1>
          <p data-fade className="mt-4 max-w-md text-base opacity-85">{slide.text}</p>
          <div data-fade className="pointer-events-auto mt-8 w-fit">
            <a href={slide.href}
              className="group inline-flex items-center gap-4 bg-ink py-2 pr-2 pl-6 text-xs font-semibold uppercase tracking-[0.16em] text-ivory ring-1 ring-ivory/25 transition-colors hover:bg-charcoal">
              {slide.cta}
              <span className="grid size-9 place-items-center bg-sand text-ink transition-transform group-hover:rotate-45">
                <ArrowUpRight />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-7xl items-center gap-3 px-6">
        {heroSlides.map((s, i) => (
          <button key={s.image} type="button" onClick={() => setActive(i)}
            aria-label={`Show slide ${i + 1}: ${s.eyebrow}`} aria-current={i === active}
            className="w-12 py-3">
            <span className="block h-0.5 overflow-hidden bg-current/30">
              <span data-progress={i} className={`block h-full origin-left bg-current ${i === active ? "" : "scale-x-0"}`} />
            </span>
          </button>
        ))}
        <button type="button" onClick={() => setPaused(!paused)}
          className="ml-2 py-2 text-xs uppercase tracking-widest motion-reduce:hidden">
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </section>
  );
}
