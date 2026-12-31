import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import CheckoutForm from "@/components/CheckoutForm";
import SiteShell from "@/components/SiteShell";
import { paymentMethods } from "@/lib/payments";

export const metadata: Metadata = { title: "Checkout | Dua Fits" };

async function Form() {
  await connection(); // wallet numbers are read when the page is opened
  return <CheckoutForm methods={paymentMethods()} />;
}

export default function CheckoutPage() {
  return (
    <SiteShell>
      <h1 className="font-serif text-5xl">Checkout</h1>
      <Suspense fallback={<p className="mt-6 text-sm">Loading…</p>}>
        <Form />
      </Suspense>
    </SiteShell>
  );
}
