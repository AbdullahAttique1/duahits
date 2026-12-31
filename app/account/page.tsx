import type { Metadata } from "next";
import FindOrder from "@/components/FindOrder";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "Track your order | Dua Fits" };

export default function AccountPage() {
  return (
    <SiteShell>
      <h1 className="font-serif text-5xl">Track your order</h1>
      <p className="mt-3 text-sm">No account needed: enter your order code and mobile number.</p>
      <FindOrder />
    </SiteShell>
  );
}
