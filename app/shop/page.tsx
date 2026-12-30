import PageShell from "@/components/PageShell";
import Shop from "@/components/Shop";
import { getAllProducts } from "@/lib/products";

async function Content({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c = "All" } = await searchParams;
  return <Shop key={c} initial={c} products={await getAllProducts()} />;
}

export default function Page({ searchParams }: PageProps<"/shop">) {
  return <PageShell title="Shop"><Content searchParams={searchParams as Promise<{ c?: string }>} /></PageShell>;
}
