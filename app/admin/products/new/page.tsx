import { getSql } from "@/lib/db";
import { addProduct } from "../../actions";
import Shell, { button, card, field } from "../../Shell";

async function load() {
  const categories = await getSql()`SELECT id, name FROM categories ORDER BY name`;
  return (
    <div className={`${card} max-w-3xl`}>
          <form action={addProduct} className="mt-4 grid gap-3 sm:grid-cols-2">
        <input name="name" required aria-label="Name" placeholder="Name" className={field} />
        <input name="price" type="number" min="1" step="1" required aria-label="Price in rupees" placeholder="Price (Rs)" className={field} />
        <select name="category" aria-label="Category" className={field}>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <label className="text-sm">Upload image (JPG, PNG or WebP, up to 4 MB)
          <input name="file" type="file" accept="image/jpeg,image/png,image/webp" className={field} />
        </label>
        <input name="image" type="url" aria-label="Image link" placeholder="Or paste an image link (https://…)" className={field} />
        <button className={`${button} sm:col-span-2`}>Add product</button>
      </form>
    </div>
  );
}

export default function Page({ searchParams }: PageProps<"/admin/products/new">) {
  return <Shell title="Add product" searchParams={searchParams as Promise<{ m?: string }>} load={load} />;
}
