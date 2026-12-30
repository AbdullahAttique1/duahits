import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ProductView from "@/components/ProductView";
import { getAllProducts } from "@/lib/products";

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = (await getAllProducts()).find((p) => p.id === Number(id));
  if (!product) notFound();
  return (
    <>
      <h2 className="mb-6 font-serif text-3xl">{product.name}</h2>
      <ProductView key={product.id} product={product} />
    </>
  );
}

export default function Page({ params }: PageProps<"/products/[id]">) {
  return <PageShell title="Product"><Content params={params} /></PageShell>;
}
