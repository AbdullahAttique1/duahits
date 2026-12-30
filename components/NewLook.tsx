"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { photoHref } from "@/lib/photo-links";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lookbook } from "@/lib/lookbook";
import { productHref } from "@/lib/slug";
import { ArrowUpRight } from "./icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const price = new Intl.NumberFormat("en-PK");

export default function NewLook() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const item = lookbook.items[active];

  // Scroll in: heading rises, photo wipes open, pins pop, then pulse.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      })
        .from("[data-title]", { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.1 })
        .fromTo("[data-frame]", { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.inOut" }, 0)
        .from("[data-photo]", { scale: 1.25, duration: 1.4 }, 0.2)
        .from("[data-pin]", { scale: 0, duration: 0.5, stagger: 0.15, ease: "back.out(2)" }, 0.9)
        .from("[data-card]", { x: -40, autoAlpha: 0, duration: 0.6 }, 1);

      gsap.fromTo("[data-ring]", { scale: 1, opacity: 0.8 },
        { scale: 2.2, opacity: 0, duration: 1.6, repeat: -1, stagger: 0.3, ease: "power1.out" });
    });
  }, { scope: root });

  // Swap animation when another pin is picked.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-pick]", { y: 14, autoAlpha: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" });
    });
  }, { scope: root, dependencies: [active], revertOnUpdate: true });

  return (
    <section ref={root} id="new-look" aria-labelledby="look-title" className="scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-8 bg-sand/30 px-5 py-10 sm:px-10 lg:grid-cols-[1fr_minmax(0,26rem)_1fr] lg:py-0">
        <div className="lg:self-start lg:pt-12">
          <h2 id="look-title" data-title className="font-serif text-4xl uppercase sm:text-5xl">New look</h2>
          <p data-title className="mt-3 text-sm text-charcoal/70">Tap a dot to see what he is wearing.</p>
        </div>

        <div data-frame className="relative aspect-[3/4] overflow-hidden bg-charcoal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-photo src={lookbook.image} alt="Model wearing a formal outfit" loading="lazy"
            className="h-full w-full object-cover" />
          <Link href={photoHref(lookbook.image)} aria-label="View this outfit" className="absolute inset-0" />
          {lookbook.items.map((it, i) => (
            <button key={it.name} type="button" data-pin onClick={() => setActive(i)}
              aria-pressed={i === active} aria-label={`Show ${it.name}`}
              style={{ left: `${it.x}%`, top: `${it.y}%` }}
              className="absolute -mt-4 -ml-4 grid size-8 place-items-center rounded-full">
              <span data-ring aria-hidden="true" className="absolute inset-1.5 rounded-full border border-ivory opacity-0" />
              <span className={`size-4 rounded-full border-2 border-ivory shadow transition-colors ${i === active ? "bg-ink" : "bg-ivory/60"}`} />
            </button>
          ))}
        </div>

        <div data-card aria-live="polite" className="lg:self-end lg:pb-12">
          <div className="flex items-center gap-4 bg-ivory p-3 shadow-lg shadow-ink/10">
            <Link key={item.name} href={productHref(item.name)} aria-label={item.name} className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-pick src={item.image} alt="" className="h-24 w-20 object-cover" />
            </Link>
            <div className="min-w-0">
              <h3 data-pick className="font-serif text-xl leading-tight"><Link href={productHref(item.name)}>{item.name}</Link></h3>
              <p data-pick className="mt-1 text-sm font-semibold">Rs {price.format(item.price)}</p>
              <Link data-pick href={productHref(item.name)}
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest">
                Shop now <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
