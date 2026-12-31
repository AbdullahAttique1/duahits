"use client";

import { useRef, useState } from "react";
import { photoHref } from "@/lib/photo-links";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portraits } from "@/lib/placeholder-images";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Sample claims: keep only what is true for your products. x and y are % of the photo. */
const features = [
  { title: "Tailored fit", text: "Shaped through the body with room to move.", x: 40, y: 38 },
  { title: "All-day comfort", text: "Made for long office days and evening events.", x: 58, y: 56 },
  { title: "Clean finishing", text: "Neat stitching and a sharp line from shoulder to hem.", x: 45, y: 74 },
];

export default function Features() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      })
        .from("[data-heading]", { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.1 })
        .from("[data-feature]", { x: -40, autoAlpha: 0, duration: 0.6, stagger: 0.15 }, 0.3)
        .from("[data-line]", { scaleX: 0, transformOrigin: "left center", duration: 0.8, stagger: 0.15 }, 0.4)
        .from("[data-pin]", { scale: 0, duration: 0.5, stagger: 0.15, ease: "back.out(2)" }, 0.8);

      gsap.fromTo("[data-photo]", { yPercent: -6 }, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }, { scope: root });

  // Small pop on the dot that matches the chosen feature.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(`[data-dot="${active}"]`, { scale: 1.8 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    });
  }, { scope: root, dependencies: [active], revertOnUpdate: true });

  return (
    <section ref={root} id="features" aria-labelledby="features-title" className="scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <h2 id="features-title" data-heading className="text-center font-serif text-4xl sm:text-5xl">Dua Fits features</h2>
        <p data-heading className="mt-3 mb-10 text-center text-sm text-charcoal/70">What goes into every outfit.</p>

        <div className="grid items-center gap-8 bg-sand/30 p-5 sm:p-10 lg:grid-cols-2">
          <ul className="bg-ivory p-6">
            {features.map((f, i) => (
              <li key={f.title} data-feature>
                <button type="button" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)} aria-pressed={i === active}
                  className={`block w-full py-4 text-left transition-opacity ${i === active ? "" : "opacity-60"}`}>
                  <span className="block font-serif text-2xl">{f.title}</span>
                  <span className="mt-1 block text-sm">{f.text}</span>
                </button>
                <span data-line aria-hidden="true" className="block h-px bg-ink/15" />
              </li>
            ))}
          </ul>

          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden bg-charcoal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Link href={photoHref(portraits.evening)} className="absolute inset-0 block">
              <img data-photo src={portraits.evening} alt="Model in a formal outfit" loading="lazy"
              className="absolute -top-[8%] h-[116%] w-full object-cover" />
            </Link>
            {features.map((f, i) => (
              <button key={f.title} type="button" data-pin onClick={() => setActive(i)}
                aria-pressed={i === active} aria-label={`Show ${f.title}`}
                style={{ left: `${f.x}%`, top: `${f.y}%` }}
                className="absolute -mt-4 -ml-4 grid size-8 place-items-center">
                <span data-dot={i}
                  className={`size-4 rounded-full border-2 border-ivory shadow ${i === active ? "bg-ink" : "bg-ivory/60"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
