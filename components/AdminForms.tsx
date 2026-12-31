"use client";

import { useActionState } from "react";
import { login, saveProduct } from "@/app/actions/admin";
import { tones } from "@/lib/color-tone";
import type { Product } from "@/lib/products";
import { input, primary } from "./ui";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, { message: "" });
  return (
    <form action={action} className="mt-6 max-w-sm space-y-3">
      <input type="password" name="password" required aria-label="Password" placeholder="Admin password" autoComplete="current-password" className={input} />
      <button type="submit" disabled={pending} className={primary}>Log in</button>
      <p role="alert" className="text-sm">{state.message}</p>
    </form>
  );
}

export function ProductForm({ product }: { product?: Product }) {
  const [state, action, pending] = useActionState(saveProduct, { message: "" });
  return (
    <form action={action} className="grid max-w-2xl gap-4 sm:grid-cols-2">
      {product && <input type="hidden" name="id" value={product.id} />}
      <label className="text-sm">Name<input name="name" required defaultValue={product?.name} className={input} /></label>
      <label className="text-sm">Price (Rs)<input name="price" type="number" min="1" step="1" required defaultValue={product?.price} className={input} /></label>
      <label className="text-sm">Category
        <select name="category" defaultValue={product?.categorySlug ?? "suits"} className={input}>
          <option value="suits">Suits</option><option value="blazers">Blazers</option>
          <option value="shirts">Shirts</option><option value="belts">Belts</option>
        </select>
      </label>
      <label className="text-sm">Sizes, separated by commas<input name="sizes" defaultValue={product?.sizes.join(", ")} placeholder="S, M, L, XL" className={input} /></label>
      <label className="text-sm sm:col-span-2">Description<textarea name="description" rows={3} defaultValue={product?.description} className={input} /></label>
      <label className="text-sm">Upload a photo (JPG, PNG or WebP, up to 2 MB)<input type="file" name="photo" accept="image/jpeg,image/png,image/webp" className={input} /></label>
      <label className="text-sm">Or paste an image link<input name="imageUrl" defaultValue={product?.image} placeholder="https://…" className={input} /></label>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm">Show under “Find your colours” for</legend>
        <div className="mt-2 flex flex-wrap gap-4 text-sm">
          {tones.map((t) => (
            <label key={t.id} className="flex items-center gap-2">
              <input type="checkbox" name="tones" value={t.id} defaultChecked={product?.tones.includes(t.id)} />{t.name}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="isNew" defaultChecked={product?.isNew ?? true} />New arrival</label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className={primary}>{pending ? "Saving…" : product ? "Save changes" : "Add product"}</button>
        <p role="status" className="mt-2 text-sm font-semibold">{state.message}</p>
      </div>
    </form>
  );
}

export function DeleteButton({ name }: { name: string }) {
  return (
    <button type="submit" className="text-xs text-red-800 underline"
      onClick={(e) => { if (!confirm(`Delete ${name}?`)) e.preventDefault(); }}>
      Delete
    </button>
  );
}
