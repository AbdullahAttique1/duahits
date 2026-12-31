import type { Metadata } from "next";
import Bag from "@/components/Bag";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "Your bag | Dua Fits" };

export default function CartPage() {
  return (
    <SiteShell>
      <h1 className="font-serif text-5xl">Your bag</h1>
      <Bag />
    </SiteShell>
  );
}
