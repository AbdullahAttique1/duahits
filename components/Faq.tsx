"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Replace each answer in [brackets] with your real policy. */
const faqs = [
  { q: "How do I choose my size?", a: "[Add your size chart and measuring guide here.]" },
  { q: "How long does delivery take?", a: "[Add delivery times and charges here.]" },
  { q: "Can I return or exchange an item?", a: "[Add your return and exchange policy here.]" },
  { q: "Which payment methods do you accept?", a: "[Add your payment methods here.]" },
];

export default function Faq() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-item]", {
        x: -30, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="faq" aria-labelledby="faq-title" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <h2 id="faq-title" className="mb-10 text-center font-serif text-4xl sm:text-5xl">Common questions</h2>
        {faqs.map((f) => (
          <details key={f.q} data-item name="faq" onToggle={() => ScrollTrigger.refresh()} className="group border-b border-ink/15">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-serif text-2xl [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 text-sm text-charcoal/80">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
