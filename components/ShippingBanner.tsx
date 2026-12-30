"use client";

import { useRef, useState } from "react";
import { photoHref } from "@/lib/photo-links";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { placeholder, portraits } from "@/lib/placeholder-images";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const images = [placeholder.coat, portraits.formal, portraits.evening, placeholder.knit];
const message = "Free delivery across Pakistan";

export default function ShippingBanner() {
  const root = useRef<HTMLElement>(null);
  const loop = useRef<gsap.core.Tween | null>(null);
  const [paused, setPaused] = useState(false);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Two identical halves, so moving by -50% loops without a jump.
      const tween = gsap.to("[data-track]", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
      tween.totalTime(tween.duration() * 100); // room to play backwards
      loop.current = tween;

      // Scrolling speeds the text up and follows the scroll direction.
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 5);
          tween.timeScale(self.direction * boost);
          gsap.to(tween, { timeScale: self.direction, duration: 0.8, overwrite: true });
        },
      });

      gsap.fromTo("[data-image]", { yPercent: -8 }, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }, { scope: root });

  useGSAP(() => {
    loop.current?.paused(paused);
  }, { dependencies: [paused] });

  return (
    <section ref={root} aria-label="Delivery offer" className="relative h-80 overflow-hidden bg-charcoal text-ivory sm:h-96">
      <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4">
        {images.map((src, i) => (
          <Link href={photoHref(src)} key={src} aria-label="View product" className={`relative overflow-hidden ${i > 1 ? "hidden md:block" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-image src={src} alt="" loading="lazy"
              className="absolute -top-[10%] h-[120%] w-full object-cover" />
          </Link>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-ink/45" />

      <p className="sr-only">{message}</p>
      <div aria-hidden="true" className="pointer-events-none relative flex h-full items-center">
        <div data-track className="flex w-max shrink-0">
          {[0, 1].map((half) => (
            <div key={half} className="flex">
              {[0, 1, 2, 3].map((n) => (
                <span key={n} className="flex items-center gap-10 pr-10 font-serif text-4xl italic whitespace-nowrap sm:text-6xl">
                  {message}
                  <span className="h-px w-16 bg-ivory/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <button type="button" onClick={() => setPaused(!paused)}
        className="absolute right-4 bottom-3 py-2 text-xs uppercase tracking-widest motion-reduce:hidden">
        {paused ? "Play" : "Pause"}
      </button>
    </section>
  );
}
