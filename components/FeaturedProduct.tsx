"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { featuredProduct as product } from "@/lib/featured-product";

import { productHref } from "@/lib/slug";
import { addToCart } from "@/lib/store";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const price = new Intl.NumberFormat("en-PK");
const choice = "border px-4 py-2 text-xs font-semibold transition-colors";

export default function FeaturedProduct() {
  const root = useRef<HTMLElement>(null);
  const [colour, setColour] = useState(0);
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");

  const { contextSafe } = useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Each photo wipes open as it reaches the screen.
      gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((shot) => {
        gsap.timeline({ scrollTrigger: { trigger: shot, start: "top 85%", once: true } })
          .fromTo(shot, { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power4.inOut" })
          .from(shot.querySelector("img"), { scale: 1.3, duration: 1.3, ease: "power3.out" }, 0.15);
      });
      gsap.from("[data-detail]", {
        y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    });
  }, { scope: root });

  const addToBag = contextSafe(() => {
    if (size) addToCart({ id: 201, name: product.name, price: product.price, image: product.photos[0].src, size: `${size}, ${product.colours[colour].name}`, qty: quantity });
    setNote(size ? "Added to your bag." : "Please choose a size first.");
    if (!size && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      gsap.fromTo("[data-sizes]", { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    }
  });

  return (
    <section ref={root} id="featured" aria-labelledby="featured-title" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div className="mx-auto grid w-full max-w-xl gap-2">
          {product.photos.map((photo) => (
            <div key={photo.src} data-shot className="aspect-[3/4] overflow-hidden bg-charcoal">
              <Link href={productHref(product.name)} className="block h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.alt} loading="lazy" style={{ objectPosition: photo.focus }}
                className="h-full w-full object-cover" />
              </Link>
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 data-detail id="featured-title" className="font-serif text-4xl sm:text-5xl"><Link href={productHref(product.name)}>{product.name}</Link></h2>
          <p data-detail className="mt-3 text-lg font-semibold">Rs {price.format(product.price)}</p>
          <p data-detail className="mt-4 text-sm text-charcoal/80">{product.text}</p>
          <ul data-detail className="mt-4 list-disc pl-5 text-sm text-charcoal/80">
            {product.points.map((point) => <li key={point}>{point}</li>)}
          </ul>

          <fieldset data-detail className="mt-6">
            <legend className="mb-2 text-xs uppercase tracking-widest">Colour: {product.colours[colour].name}</legend>
            <div className="flex gap-3">
              {product.colours.map((c, i) => (
                <button key={c.name} type="button" onClick={() => setColour(i)} aria-label={c.name}
                  aria-pressed={i === colour} style={{ backgroundColor: c.hex }}
                  className={`size-8 rounded-full ring-offset-2 ring-offset-ivory ${i === colour ? "ring-2 ring-ink" : ""}`} />
              ))}
            </div>
          </fieldset>

          <div data-detail className="mt-6">
            <fieldset data-sizes>
              <legend className="mb-2 text-xs uppercase tracking-widest">Size</legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} type="button" aria-pressed={s === size}
                    onClick={() => { setSize(s); setNote(""); }}
                    className={`${choice} ${s === size ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div data-detail className="mt-6 flex gap-3">
            <div className="flex items-center border border-ink/20">
              <button type="button" aria-label="Decrease quantity" className="px-4 py-3"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <span aria-live="polite" className="w-6 text-center text-sm">{quantity}</span>
              <button type="button" aria-label="Increase quantity" className="px-4 py-3"
                onClick={() => setQuantity(Math.min(10, quantity + 1))}>+</button>
            </div>
            <button type="button" onClick={addToBag}
              className="flex-1 bg-ink py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-charcoal">
              Add to bag
            </button>
          </div>
          <p role="status" className="mt-3 min-h-5 text-sm text-charcoal/80">{note}</p>
        </div>
      </div>
    </section>
  );
}
