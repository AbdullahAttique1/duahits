"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FooterBottom from "./FooterBottom";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const columns = [
  { title: "Shop", links: [["Categories", "#shop"], ["New arrivals", "#new-arrivals"], ["Belts", "/shop?c=Belts"], ["Blazers", "/shop?c=Blazers"]] },
  { title: "About", links: [["Our brand", "#about"], ["Features", "#features"], ["Journal", "#journal"], ["FAQ", "#faq"]] },
];

/** Add your real details here. Empty ones stay hidden. */
const contact = [
  { label: "Email", value: "" },
  { label: "Phone", value: "" },
  { label: "Address", value: "" },
];

/** Add your profile links. A name without a link shows as plain text. */
const socials = [
  { label: "Facebook", href: "" },
  { label: "Instagram", href: "" },
  { label: "TikTok", href: "" },
];

const heading = "mb-4 text-xs font-semibold uppercase tracking-[0.16em]";

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);
  const details = contact.filter((c) => c.value);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-col]", {
        y: 40, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 90%", once: true },
      });
    });
  }, { scope: root });

  return (
    <footer ref={root} className="border-t border-ink/10 px-4 pt-16 pb-8 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div data-col>
            <h2 className={heading}>Newsletter</h2>
            <p className="text-sm text-charcoal/70">News on new arrivals and offers.</p>
            <form className="mt-4 max-w-sm" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <label htmlFor="news-email" className="sr-only">Email address</label>
              <input id="news-email" type="email" required placeholder="Your email address"
                className="w-full border-b border-ink/30 bg-transparent py-3 text-sm" />
              <button type="submit" className="mt-4 w-full bg-ink py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-charcoal">
                Subscribe
              </button>
              <p role="status" className="mt-2 text-sm">{sent ? "Sign-up is not open yet." : ""}</p>
            </form>
          </div>

          {columns.map((column) => (
            <nav key={column.title} data-col aria-label={column.title}>
              <h2 className={heading}>{column.title}</h2>
              <ul className="space-y-3 text-sm text-charcoal/80">
                {column.links.map(([label, href]) => (
                  <li key={label}><a href={href} className="hover:underline">{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}

          <div data-col>
            <h2 className={heading}>Contact</h2>
            {details.length ? (
              <ul className="space-y-3 text-sm text-charcoal/80">
                {details.map((c) => <li key={c.label}>{c.label}: {c.value}</li>)}
              </ul>
            ) : (
              <p className="text-sm text-charcoal/70">Contact details coming soon.</p>
            )}
            <ul aria-label="Social media" className="mt-5 flex flex-wrap gap-2 text-xs">
              {socials.map((s) => (
                <li key={s.label} className="border border-ink/20 px-3 py-2">
                  {s.href ? <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a> : s.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
}
