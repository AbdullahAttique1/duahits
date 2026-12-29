"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "./icons";

gsap.registerPlugin(useGSAP);

const messages = [
  "New formal collection is now live",
  "Free delivery across Pakistan",
  "Tailored for comfort and a clean fit",
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const text = useRef<HTMLParagraphElement>(null);
  const step = (by: number) => setIndex((i) => (i + by + messages.length) % messages.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4000);
    return () => clearInterval(id);
  }, [paused]);

  useGSAP(() => {
    gsap.fromTo(text.current, { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45 });
  }, [index]);

  return (
    <div
      className="flex h-10 items-center justify-center gap-4 bg-ink text-ivory"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <button type="button" onClick={() => step(-1)} aria-label="Previous message" className="p-2"><ChevronLeft /></button>
      <p ref={text} className="w-64 text-center text-xs tracking-wide sm:w-80">{messages[index]}</p>
      <button type="button" onClick={() => step(1)} aria-label="Next message" className="p-2"><ChevronRight /></button>
    </div>
  );
}
