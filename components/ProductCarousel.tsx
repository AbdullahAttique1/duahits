"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import type { Product } from "@/lib/products";
import { ChevronLeft, ChevronRight } from "./icons";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

const price = new Intl.NumberFormat("en-PK");
const arrow =
  "border border-ink/20 p-2 transition-colors hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30";

export default function ProductCarousel({ products, isSample }: { products: Product[]; isSample: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Scroll reveal: heading, then each card wipes up while its photo settles.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
      })
        .from("[data-head]", { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.1 })
        .fromTo("[data-frame]", { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, stagger: 0.1, ease: "power4.inOut" }, 0.1)
        .from("[data-photo]", { scale: 1.3, duration: 1.2, stagger: 0.1 }, 0.3)
        .from("[data-info]", { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, 0.6);
    });

    // This section streams in late and changes the page height,
    // so sections below it need their scroll positions measured again.
    ScrollTrigger.refresh();
  }, { scope: root });

  // Progress line and arrow states follow the scroll position.
  useGSAP(() => {
    const el = track.current;
    if (!el) return;
    const fill = gsap.quickTo("[data-progress]", "scaleX", { duration: 0.3, ease: "power2.out" });
    const update = () => {
      fill(Math.min((el.scrollLeft + el.clientWidth) / el.scrollWidth, 1));
      setAtStart(el.scrollLeft <= 2);
      setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);
    };
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      gsap.killTweensOf(el);
      resize.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, { scope: root });

  const scroll = (direction: number) => {
    const el = track.current;
    if (!el || el.children.length < 2) return;
    const [first, second] = Array.from(el.children) as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    const perView = Math.max(1, Math.round(el.clientWidth / step));
    const x = gsap.utils.clamp(0, el.scrollWidth - el.clientWidth,
      (Math.round(el.scrollLeft / step) + direction * perView) * step);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const restoreSnap = () => { el.style.scrollSnapType = ""; };

    el.style.scrollSnapType = "none"; // snapping would fight the tween
    gsap.to(el, {
      scrollTo: { x, autoKill: true, onAutoKill: restoreSnap },
      duration: reduced ? 0 : 0.9,
      ease: "power3.inOut",
      overwrite: true,
      onComplete: restoreSnap,
    });
  };

  return (
    <div ref={root}>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 id="new-title" data-head className="font-serif text-4xl sm:text-5xl">New arrivals</h2>
          {isSample && <p data-head className="mt-2 text-sm text-charcoal/70">Sample products and prices for preview.</p>}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} disabled={atStart} aria-label="Previous products" className={arrow}>
            <ChevronLeft />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={atEnd} aria-label="Next products" className={arrow}>
            <ChevronRight />
          </button>
        </div>
      </div>

      <ul ref={track} className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((p) => (
          <li key={p.id} className="group relative w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-[calc((100%-3rem)/4)]">
            <Link href={`/products/${p.id}`} className="block">
            <div data-frame className="relative aspect-[3/4] overflow-hidden bg-charcoal">
              <div data-photo className="h-full w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.name} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <span className="absolute top-3 left-3 bg-ivory px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-widest">New</span>
            </div>
            <div data-info>
              <p className="mt-3 text-xs uppercase tracking-widest text-charcoal/60">{p.category}</p>
              <h3 className="mt-1 font-serif text-xl">{p.name}</h3>
              <p className="mt-1 text-sm font-semibold">Rs {price.format(p.price)}</p>
            </div>
            </Link>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="mt-6 h-0.5 bg-ink/10">
        <div data-progress className="h-full origin-left bg-ink" />
      </div>
    </div>
  );
}
