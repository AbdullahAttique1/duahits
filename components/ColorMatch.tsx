"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { tones, type ToneId } from "@/lib/color-tone";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Tagged = { slug: string; name: string; src: string; tones: string[] };

export default function ColorMatch({ products = [] }: { products?: Tagged[] }) {
  const root = useRef<HTMLElement>(null);
  const [toneId, setToneId] = useState<ToneId | null>(null);
  const tone = tones.find((t) => t.id === toneId);
  // Your own tagged products come first, then the style photos: ten at most.
  const suits: { name: string; src: string; slug?: string }[] = tone
    ? [...products.filter((p) => p.tones.includes(tone.id)), ...tone.suits].slice(0, 10)
    : [];

  useGSAP(() => {
    if (!toneId) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-result]", { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" });
    });
    ScrollTrigger.refresh(); // the page just grew
  }, { scope: root, dependencies: [toneId], revertOnUpdate: true });

  return (
    <section ref={root} id="color-match" aria-labelledby="color-title" className="scroll-mt-24 bg-ink/[0.03] px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 id="color-title" className="font-serif text-4xl sm:text-5xl">Find your colours</h2>
        <p className="mt-3 text-sm text-charcoal/80">Pick your skin tone to see the suits that suit you.</p>

        <div role="group" aria-label="Skin tone" className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-8">
          {tones.map((t) => (
            <button key={t.id} type="button" onClick={() => setToneId(t.id)} aria-pressed={toneId === t.id}
              className="group flex w-20 flex-col items-center gap-2 text-xs font-semibold">
              <span style={{ backgroundColor: t.hex }}
                className={`size-16 rounded-full ring-offset-4 ring-offset-ivory transition group-hover:scale-105 ${toneId === t.id ? "ring-2 ring-ink" : ""}`} />
              {t.name}
            </button>
          ))}
        </div>

        <div aria-live="polite">
          {tone && (
            <>
              <h3 className="mt-12 font-serif text-3xl">Suits for {tone.name.toLowerCase()} skin</h3>
              <p className="mt-2 text-sm text-charcoal/80">{tone.advice}</p>
              <ul className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4">
                {suits.map((suit) => {
                  const card = (
                    <>
                      <span className="relative block aspect-[3/4] overflow-hidden bg-ink/10">
                        <Image src={suit.src} alt={suit.name} fill unoptimized referrerPolicy="no-referrer"
                          sizes="(max-width: 640px) 50vw, 330px" className="object-cover object-top" />
                      </span>
                      <span className="mt-2 block font-serif text-lg sm:text-xl">{suit.name}</span>
                    </>
                  );
                  return (
                    <li key={suit.src} data-result className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.667rem)]">
                      {suit.slug ? <Link href={`/product/${suit.slug}`} className="block">{card}</Link> : card}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-6 text-xs text-charcoal/70">
                A style guide, not a rule. Wear what you like.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
