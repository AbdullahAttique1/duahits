import Link from "next/link";
import { rupees } from "@/lib/format";

export default function ProductCard({ product }: { product: { slug: string; name: string; image: string; price: number } }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="aspect-[3/4] overflow-hidden bg-ink/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
      </div>
      <h3 className="mt-3 font-serif text-xl">{product.name}</h3>
      <p className="mt-1 text-sm font-semibold">{rupees(product.price)}</p>
    </Link>
  );
}
