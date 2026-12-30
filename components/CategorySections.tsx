import Link from "next/link";
import { getAllProducts } from "@/lib/products";
import { label } from "@/lib/availability";

export default async function CategorySections() {
  const products = await getAllProducts();
  return (
    <>
      {["Shirts", "Trousers", "Belts"].map((category) => (
        <section key={category} id={`${label(category).toLowerCase()}-section`} className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-serif text-4xl">{label(category)}</h2>
            <Link href={`/shop?c=${category}`} className="text-sm underline">View all</Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {products.filter((p) => p.category === category).slice(0, 8).map((p) => (
              <li key={p.id}>
                <Link href={`/products/${p.id}`} className="group block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="aspect-[3/4] w-full object-cover object-top" />
                  <h3 className="mt-3 font-serif text-xl group-hover:underline">{p.name}</h3>
                  <p className="text-sm font-semibold">Rs {p.price.toLocaleString("en-PK")}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section id="blazers-section" className="mx-4 my-12 scroll-mt-28 rounded-3xl bg-ink px-6 py-20 text-center text-ivory sm:mx-6">
        <h2 className="font-serif text-4xl sm:text-5xl">Blazers</h2>
        <p className="mt-3 text-sm uppercase tracking-[0.3em] text-sand">Coming soon</p>
      </section>
    </>
  );
}
