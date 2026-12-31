import { Suspense } from "react";
import { notFound } from "next/navigation";
import BuyBox from "@/components/BuyBox";
import ProductCard from "@/components/ProductCard";
import SiteShell from "@/components/SiteShell";
import { rupees } from "@/lib/format";
import { getCatalogue } from "@/lib/products";

async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { products, isSample } = await getCatalogue();
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  const related = products.filter((p) => p.categorySlug === product.categorySlug && p.slug !== slug).slice(0, 4);

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="aspect-[3/4] overflow-hidden bg-ink/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.name} className="h-full w-full object-cover object-top" />
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs uppercase tracking-widest text-charcoal/60">{product.category}</p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg font-semibold">{rupees(product.price)}</p>
          <p className="mt-4 text-sm whitespace-pre-line text-charcoal/80">{product.description}</p>
          {isSample && <p className="mt-3 text-sm font-semibold">Sample product: it cannot be ordered yet.</p>}
          <BuyBox key={product.slug} product={product} />
          <p className="mt-6 text-sm text-charcoal/70">Cash on delivery, JazzCash or Easypaisa.</p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-serif text-3xl">You may also like</h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
          </ul>
        </section>
      )}
    </>
  );
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <SiteShell>
      <Suspense fallback={<p className="text-sm">Loading…</p>}>
        <Product params={params} />
      </Suspense>
    </SiteShell>
  );
}
