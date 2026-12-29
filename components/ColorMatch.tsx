"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { garmentPhotos, garments, tones, verdictLabel, type ToneId, type Verdict } from "@/lib/color-tone";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const badge: Record<Verdict, string> = {
  great: "bg-ink text-ivory",
  good: "bg-sand text-ink",
  care: "border border-ink/40 text-ink",
};

export default function ColorMatch() {
  const root = useRef<HTMLElement>(null);
  const [tone, setTone] = useState<ToneId | null>(null);

  const [picked, setPicked] = useState<number | null>(null);
  const [showImages, setShowImages] = useState(false);

  const garment = picked === null ? null : garments[picked];
  const result = tone && garment ? garment.match[tone] : undefined;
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
  }, { scope: root, dependencies: [tone, picked, showImages], revertOnUpdate: true });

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
            <p className="mt-10 text-center text-sm font-semibold">Now pick a colour.</p>
            <div role="group" aria-label="Colour" className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2 sm:gap-3">
              {garments.map((c, i) => (
                <button key={c.name} type="button" onClick={() => { setPicked(i); setShowImages(false); }} aria-pressed={picked === i}
                  className={`flex items-center gap-2 border px-3 py-2 text-sm font-semibold ${picked === i ? "border-ink bg-ivory" : "border-ink/20"}`}>
                  <span className="size-5 rounded-full" style={{ backgroundColor: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>

            <div aria-live="polite">
              {garment && result && (
                <div className="mt-6 text-center">
                  <span className={`inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest ${badge[result[0]]}`}>
                    {verdictLabel[result[0]]}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl">{garment.name}</h3>
                  <p className="mt-1 text-sm">{result[1]}</p>
                  <p className="mt-1 text-sm text-charcoal/80">Wear it with: {pairWith.join(", ")}.</p>
                  <button type="button" onClick={() => setShowImages(!showImages)} aria-expanded={showImages}
                    className="mt-5 bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-charcoal">
                    {showImages ? "Hide images" : `See in images (${garmentPhotos[garment.name].length})`}
                  </button>
                </div>
              )}
            </div>

            {garment && showImages && (
              <ul className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4">
                {garmentPhotos[garment.name].map((p, i) => (
                  <li key={p.src} data-result className="w-[calc(50%-0.375rem)] max-w-64 sm:w-64">
                    <a href={p.src} target="_blank" rel="noreferrer" className="relative block aspect-[3/4] overflow-hidden bg-ink/10">
                      <Image src={p.src} alt={`${garment.name}, photo ${i + 1}`} fill unoptimized={p.src.startsWith("https")}
                        sizes="(max-width: 640px) 50vw, 256px" className="object-cover object-top" />
                    </a>
                    {p.credit && (
                      <span className="mt-2 block text-center text-xs text-charcoal/60">
                        Example photo: {p.credit} / Unsplash
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-6 text-center text-xs text-charcoal/70">
              A style guide, not a rule. Lighting and undertone change how a colour looks, so wear what you like.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
