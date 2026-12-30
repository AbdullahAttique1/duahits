"use client";

import { useRef } from "react";
import { photoHref } from "@/lib/photo-links";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { placeholder, portraits } from "@/lib/placeholder-images";
import { ArrowUpRight } from "./icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Each photo has its own place and scroll speed (bigger speed = more movement). */
const photos = [
  { src: portraits.formal, place: "left-[4%] top-[4%] w-24 sm:w-40", speed: 90 },
  { src: portraits.suits, place: "right-[6%] top-[8%] w-28 sm:w-44", speed: 160 },
  { src: placeholder.shirt, place: "left-[10%] bottom-[6%] w-24 sm:w-36", speed: 180 },
  { src: portraits.evening, place: "right-[4%] bottom-[10%] w-24 sm:w-40", speed: 110 },
  { src: placeholder.coat, place: "left-[24%] top-[40%] hidden w-28 xl:block", speed: 50 },
  { src: portraits.menu, place: "right-[23%] top-[52%] hidden w-28 xl:block", speed: 70 },
];

export default function BrandStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Parallax on the outer box, so it does not clash with the reveal inside.
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el) => {
        const speed = Number(el.dataset.float);
        gsap.fromTo(el, { y: speed / 2 }, {
          y: -speed / 2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });
      gsap.from("[data-photo]", {
        scale: 0.6, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
      });
      gsap.from("[data-copy]", {
        y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 55%", once: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="about" aria-labelledby="story-title"
      className="relative flex min-h-[46rem] items-center justify-center overflow-hidden bg-[#3b2d25] px-6 text-center text-ivory lg:min-h-[58rem]">
      {photos.map((p) => (
        <div key={p.src} data-float={p.speed} className={`absolute ${p.place}`}>
          <div data-photo className="aspect-[3/4] overflow-hidden shadow-xl shadow-ink/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Link href={photoHref(p.src)} aria-label="View product" className="block h-full">
              <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </Link>
          </div>
        </div>
      ))}

      <div className="relative max-w-md">
        <h2 data-copy id="story-title" className="font-serif text-4xl sm:text-6xl">The brand behind the clothes</h2>
        <p data-copy className="mt-4 text-sm text-ivory/80">
          Dua Fits is about men&apos;s formal wear: trousers, shirts, blazers and suits.
        </p>
        <div data-copy className="mt-8">
          <a href="#shop" className="inline-flex items-center gap-3 bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-sand">
            Explore <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
