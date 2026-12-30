import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ProductView from "@/components/ProductView";
import { findProduct, getAllProducts } from "@/lib/products";

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const all = await getAllProducts();
  const product = findProduct(all, id);
  if (!product) notFound();
  // Same category first, then everything else.
  const related = all
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);
  return <ProductView key={product.id} product={product} related={related} />;
}

export default function Page({ params }: PageProps<"/products/[id]">) {
  return <PageShell><Content params={params} /></PageShell>;
}
