import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/AdminForms";
import { requireAdmin } from "@/lib/auth";
import { getCatalogue } from "@/lib/products";

async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { products, isSample } = await getCatalogue();
  await requireAdmin();
  const product = isSample ? undefined : products.find((p) => p.id === Number(id));
  if (!product) notFound();
  return <ProductForm product={product} />;
}

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Link href="/admin" className="text-xs uppercase tracking-widest underline">Back to admin</Link>
      <h1 className="mt-3 mb-6 font-serif text-4xl">Edit product</h1>
      <Suspense fallback={<p className="text-sm">Loading…</p>}>
        <Edit params={params} />
      </Suspense>
    </main>
  );
}
