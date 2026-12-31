import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import SiteShell from "@/components/SiteShell";
import { input, primary } from "@/components/ui";
import { getCatalogue } from "@/lib/products";

export const metadata: Metadata = { title: "Shop | Dua Fits" };

type Search = Promise<{ category?: string | string[]; q?: string | string[] }>;
const categories = [["", "All"], ["suits", "Suits"], ["blazers", "Blazers"], ["shirts", "Shirts"], ["belts", "Belts"]];

async function Results({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const category = String(params.category ?? "");
  const q = String(params.q ?? "").trim();
  const { products, isSample } = await getCatalogue();
  const shown = products.filter((p) =>
    (!category || p.categorySlug === category) &&
    `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <form action="/shop" role="search" className="mt-6 flex max-w-md gap-2">
        {category && <input type="hidden" name="category" value={category} />}
        <label htmlFor="search" className="sr-only">Search products</label>
        <input id="search" name="q" type="search" key={q} defaultValue={q} placeholder="Search products" className={input} />
        <button type="submit" className={primary}>Search</button>
      </form>
      <nav aria-label="Categories" className="mt-5 flex flex-wrap gap-2">
        {categories.map(([slug, label]) => (
          <Link key={label} href={slug ? `/shop?category=${slug}` : "/shop"} aria-current={slug === category ? "page" : undefined}
            className={`border px-4 py-2 text-xs font-semibold uppercase tracking-widest ${slug === category ? "border-ink bg-ink text-ivory" : "border-ink/20"}`}>
            {label}
          </Link>
        ))}
      </nav>
      {isSample && <p className="mt-4 text-sm text-charcoal/70">Sample products and prices for preview.</p>}
      {shown.length ? (
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {shown.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
        </ul>
      ) : (
        <p className="mt-10">Nothing found. <Link href="/shop" className="underline">See all products</Link></p>
      )}
    </>
  );
}

export default function Shop({ searchParams }: { searchParams: Search }) {
  return (
    <SiteShell>
      <h1 className="font-serif text-5xl">Shop</h1>
      <Suspense fallback={<p className="mt-6 text-sm">Loading products…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </SiteShell>
  );
}
