"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Sample answers: replace with your real policy before launch. */
const faqs = [
  { q: "How do I choose my size?", a: "Measure your chest and waist over a light shirt and match them to the size on the product page. If you are between two sizes, go one size up." },
  { q: "How long does delivery take?", a: "Orders usually arrive in 3 to 5 working days, or up to 7 for remote areas. Delivery is free across Pakistan." },
  { q: "Can I return or exchange an item?", a: "Yes. You can exchange or return unworn items with tags within 14 days of delivery." },
  { q: "Which payment methods do you accept?", a: "We accept cash on delivery, JazzCash and Easypaisa." },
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
