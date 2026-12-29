"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { garments, tones, verdictLabel, type ToneId, type Verdict } from "@/lib/color-tone";
import GarmentArt from "./GarmentArt";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const order: Record<Verdict, number> = { great: 0, good: 1, care: 2 };
const badge: Record<Verdict, string> = {
  great: "bg-ink text-ivory",
  good: "bg-sand text-ink",
  care: "border border-ink/40 text-ink",
};

export default function ColorMatch() {
  const root = useRef<HTMLElement>(null);
  const [tone, setTone] = useState<ToneId | null>(null);

  const results = tone
    ? [...garments].sort((a, b) => order[a.match[tone][0]] - order[b.match[tone][0]])
    : [];

  useGSAP(() => {
    if (!tone) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-result]", { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" });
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
            <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
              {results.map((g) => {
                const [verdict, why] = g.match[tone];
                return (
                  <li key={`${tone}-${g.name}`} data-result className="bg-ivory p-4">
                    <div className="mx-auto aspect-[6/7] max-w-36"><GarmentArt kind={g.kind} hex={g.hex} /></div>
                    <span className={`mt-3 inline-block px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-widest ${badge[verdict]}`}>
                      {verdictLabel[verdict]}
                    </span>
                    <h3 className="mt-2 font-serif text-xl">{g.name}</h3>
                    <p className="mt-1 text-xs text-charcoal/80">{why}</p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-center text-xs text-charcoal/70">
              A style guide, not a rule. Lighting and undertone change how a colour looks, so wear what you like.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
