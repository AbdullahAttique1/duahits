import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Wishlist from "@/components/Wishlist";

export const metadata: Metadata = { title: "Wishlist | Dua Fits" };

export default function WishlistPage() {
  return (
    <SiteShell>
      <h1 className="font-serif text-5xl">Wishlist</h1>
      <Wishlist />
    </SiteShell>
  );
}
