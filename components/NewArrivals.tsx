import { Suspense } from "react";
import { getNewArrivals } from "@/lib/products";
import ProductCarousel from "./ProductCarousel";

async function Products() {
  return <ProductCarousel {...await getNewArrivals()} />;
}

export default function NewArrivals() {
  return (
    <section id="new-arrivals" aria-label="New arrivals" className="scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <Suspense fallback={<p className="min-h-96 text-sm text-charcoal/70">Loading new arrivals…</p>}>
          <Products />
        </Suspense>
      </div>
    </section>
  );
}
