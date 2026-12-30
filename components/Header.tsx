"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "./icons";
import { useList } from "@/lib/store";

gsap.registerPlugin(useGSAP);

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/#shop" },
  { label: "Your Colours", href: "/#color-match" },
  { label: "Belts", href: "/shop?c=Belts" },
  { label: "Blazers", href: "/shop?c=Blazers" },
  { label: "About", href: "/#about" },
];

export default function Header() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [stuck, setStuck] = useState(false);
  const count = useList("cart").reduce((n, i) => n + i.qty, 0);

  // Pin the bar once the announcement is scrolled past; hide on the way down.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 40);
      setHidden(y > 160 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onOutside = (e: PointerEvent) => {
      if (!root.current?.querySelector("[data-bar]")?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open]);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-bar]", { y: -30, autoAlpha: 0, duration: 0.8, ease: "power3.out" });
      gsap.from("[data-nav]", { y: -8, autoAlpha: 0, stagger: 0.06, delay: 0.3 });
    });
  }, { scope: root });

  useGSAP(() => {
    if (open) gsap.from("[data-menu] a", { x: -16, autoAlpha: 0, stagger: 0.06 });
  }, { scope: root, dependencies: [open] });

  return (
    <header
      ref={root}
      className={`inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-300 focus-within:translate-y-0 sm:px-6 sm:pt-4 ${
        stuck ? "fixed" : "absolute"
      } ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div data-bar className="mx-auto max-w-7xl rounded-[2rem] bg-ivory/95 shadow-lg shadow-ink/10 backdrop-blur">
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button type="button" className="p-1 lg:hidden" onClick={() => setOpen(!open)}
              aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
            <Link href="/" className="font-serif text-lg sm:text-2xl font-semibold uppercase tracking-[0.08em] sm:tracking-[0.18em] whitespace-nowrap">
              DuaFits
            </Link>
          </div>

          <nav aria-label="Main" className="hidden gap-8 lg:flex">
            {links.map((link) => (
              <Link key={link.label} data-nav href={link.href}
                className="relative py-2 text-xs font-semibold uppercase tracking-[0.14em] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform hover:after:scale-x-100">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link data-nav href="/shop#search" aria-label={"Search"} className=""><SearchIcon /></Link>
            <Link data-nav href="/wishlist" aria-label={"Wishlist"} className=""><HeartIcon /></Link>
            <Link data-nav href="/account" aria-label={"Account"} className="hidden sm:block"><UserIcon /></Link>
            <Link data-nav href="/cart" aria-label={`Shopping bag, ${count} items`} className="relative"><BagIcon />{count > 0 && <span className="absolute -top-2 -right-2 rounded-full bg-ink px-1.5 text-[0.6rem] text-ivory">{count}</span>}</Link>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" data-menu aria-label="Mobile" className="flex flex-col px-6 pb-5 lg:hidden">
            {links.map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setOpen(false)}
                className="border-t border-ink/10 py-3 font-serif text-2xl">
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
