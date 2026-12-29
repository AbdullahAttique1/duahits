"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { posts } from "@/lib/posts";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Journal() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const { contextSafe } = useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-post]").forEach((post, i) => {
        gsap.from(post, {
          y: 60, autoAlpha: 0, duration: 0.8, delay: (i % 3) * 0.12, ease: "power3.out",
          scrollTrigger: { trigger: post, start: "top 88%", once: true },
        });
      });
    });
  }, { scope: root });

  // Height changes when an article opens, so scroll positions are re-measured.
  const toggle = contextSafe((i: number) => {
    setOpen(open === i ? null : i);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });

  return (
    <section ref={root} id="journal" aria-labelledby="journal-title" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 id="journal-title" className="mb-10 text-center font-serif text-4xl sm:text-5xl">The Dua Fits journal</h2>
        <ul className="grid items-start gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <li key={post.title} data-post className="group">
              <div className="aspect-[4/3] overflow-hidden bg-charcoal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.image} alt="" loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-widest text-charcoal/60">{post.tag}</p>
              <h3 className="mt-1 font-serif text-2xl">{post.title}</h3>
              <div id={`post-${i}`} hidden={open !== i} className="mt-2 text-sm text-charcoal/80">{post.text}</div>
              <button type="button" onClick={() => toggle(i)} aria-expanded={open === i} aria-controls={`post-${i}`}
                className="mt-2 border-b border-ink py-1 text-xs font-semibold uppercase tracking-widest">
                {open === i ? "Close" : "Read more"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
