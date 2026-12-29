"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { garments, tones, verdictLabel, type ToneId, type Verdict } from "@/lib/color-tone";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Dua Fits photos; `colour` picks the rating from lib/color-tone.ts.
const photos = [
  { name: "Navy Three-Piece", src: "/images/hero-lounge.jpg", colour: "Navy Suit" },
  { name: "Charcoal Three-Piece", src: "/images/hero-office.jpg", colour: "Charcoal Suit" },
  { name: "Navy Two-Piece", src: "/images/hero-studio.jpg", colour: "Navy Suit" },
];
const badge: Record<Verdict, string> = {
  great: "bg-ink text-ivory",
  good: "bg-sand text-ink",
  care: "border border-ink/40 text-ink",
};

export default function ColorMatch() {
  const root = useRef<HTMLElement>(null);
  const [tone, setTone] = useState<ToneId | null>(null);

  const [picked, setPicked] = useState<number | null>(null);

  const photo = picked === null ? null : photos[picked];
  const result = photo && tone ? garments.find((g) => g.name === photo.colour)?.match[tone] : undefined;
  const pairWith = tone
    ? garments.filter((g) => g.kind !== "suit" && g.match[tone][0] === "great").map((g) => g.name)
    : [];

  useGSAP(() => {
    if (!tone) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-result]", { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" });
    });
    ScrollTrigger.refresh(); // the page just grew
  }, { scope: root, dependencies: [tone], revertOnUpdate: true });

  return (
    <section ref={root} id="color-match" aria-labelledby="color-title" className="scroll-mt-24 bg-ink/[0.03] px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 id="color-title" className="font-serif text-4xl sm:text-5xl">Find your colours</h2>
          <p className="mt-3 text-sm text-charcoal/80">What is your skin tone? Pick the closest one.</p>
        </div>

        <div role="group" aria-label="Skin tone" className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-8">
          {tones.map((t) => (
            <button key={t.id} type="button" onClick={() => setTone(t.id)} aria-pressed={tone === t.id}
              className="group flex w-20 flex-col items-center gap-2 text-xs font-semibold">
              <span style={{ backgroundColor: t.hex }}
                className={`size-16 rounded-full ring-offset-4 ring-offset-ivory transition group-hover:scale-105 ${tone === t.id ? "ring-2 ring-ink" : ""}`} />
              {t.name}
            </button>
          ))}
        </div>

        <p aria-live="polite" className="sr-only">
          {tone ? `Showing colours for ${tones.find((t) => t.id === tone)?.name} skin` : ""}
        </p>

        {tone && (
          <>
            <p className="mt-10 text-center text-sm font-semibold">Now tap a photo to see if it suits you.</p>
            <ul className="mx-auto mt-4 grid max-w-3xl grid-cols-3 gap-2 sm:gap-4">
              {photos.map((p, i) => (
                <li key={p.src} data-result>
                  <button type="button" onClick={() => setPicked(i)} aria-pressed={picked === i} className="block w-full">
                    <span className={`relative block aspect-[3/4] overflow-hidden ${picked === i ? "ring-4 ring-ink" : ""}`}>
                      <Image src={p.src} alt="" fill sizes="(max-width: 768px) 33vw, 256px" className="object-cover object-top" />
                    </span>
                    <span className="mt-2 block font-serif text-base sm:text-xl">{p.name}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div aria-live="polite">
              {photo && result && (
                <div className="mx-auto mt-6 max-w-3xl bg-ivory p-6 text-center">
                  <span className={`inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest ${badge[result[0]]}`}>
                    {verdictLabel[result[0]]}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl">{photo.name}</h3>
                  <p className="mt-1 text-sm">{result[1]}</p>
                  <p className="mt-3 text-sm text-charcoal/80">Wear it with: {pairWith.join(", ")}.</p>
                </div>
              )}
            </div>

            <p className="mt-6 text-center text-xs text-charcoal/70">
              A style guide, not a rule. Lighting and undertone change how a colour looks, so wear what you like.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
