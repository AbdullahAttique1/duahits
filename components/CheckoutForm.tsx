"use client";

import { startTransition, useActionState, useState } from "react";
import Link from "next/link";
import { placeOrder } from "@/app/actions/shop";
import { rupees } from "@/lib/format";
import type { PaymentId, PaymentMethod } from "@/lib/payments";
import { useBag } from "@/lib/store";
import PayLogo from "./PayLogo";
import { input, primary } from "./ui";

export default function CheckoutForm({ methods }: { methods: PaymentMethod[] }) {
  const bag = useBag();
  const [state, action, pending] = useActionState(placeOrder, { message: "" });
  const [payment, setPayment] = useState<PaymentId>("cod");
  const chosen = methods.find((m) => m.id === payment)!;
  const total = bag.reduce((sum, b) => sum + b.price * b.qty, 0);

  if (!bag.length) {
    return <p className="mt-6">Your bag is empty. <Link href="/shop" className="underline">Continue shopping</Link></p>;
  }

  // Submitted by hand so React does not clear the fields when there is an error.
  return (
    <form className="mt-8 grid max-w-5xl gap-10 lg:grid-cols-[3fr_2fr]"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}>
      <div className="space-y-3">
        <input type="hidden" name="cart" value={JSON.stringify(bag.map(({ slug, size, qty }) => ({ slug, size, qty })))} />
        <input name="name" required aria-label="Full name" placeholder="Full name" autoComplete="name" className={input} />
        <input name="phone" required type="tel" aria-label="Mobile number" placeholder="Mobile number (03001234567)" autoComplete="tel" className={input} />
        <input name="address" required aria-label="Address" placeholder="House, street, area" autoComplete="street-address" className={input} />
        <input name="city" required aria-label="City" placeholder="City" autoComplete="address-level2" className={input} />

        <fieldset className="pt-4">
          <legend className="mb-3 font-serif text-2xl">Payment</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {methods.map((m) => {
              const off = m.id !== "cod" && !m.account;
              return (
                <label key={m.id} className={`flex min-h-24 flex-col items-center justify-center gap-2 border p-3 text-center ${payment === m.id ? "border-ink ring-1 ring-ink" : "border-ink/20"} ${off ? "opacity-50" : "cursor-pointer"}`}>
                  {m.logo ? <span className="bg-white px-2 py-1"><PayLogo src={m.logo} name={m.name} /></span>
                    : <span className="text-sm font-semibold">{m.name}</span>}
                  <span className="flex items-center gap-2 text-xs">
                    <input type="radio" name="payment" value={m.id} checked={payment === m.id} disabled={off} onChange={() => setPayment(m.id)} />
                    {off ? "Not available yet" : m.id === "cod" ? "Pay when it arrives" : m.name}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {chosen.id !== "cod" && (
          <div className="bg-sand/30 p-4 text-sm">
            <p>Send <strong>{rupees(total)}</strong> to our {chosen.name} account <strong>{chosen.account}</strong>, then enter the transaction ID from the confirmation message. We check it before sending your order.</p>
            <input name="txn" required aria-label="Transaction ID" placeholder="Transaction ID" className={`${input} mt-3 bg-ivory`} />
          </div>
        )}
      </div>

      <div className="h-fit bg-sand/30 p-6">
        <h2 className="font-serif text-2xl">Your order</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {bag.map((b) => (
            <li key={`${b.slug}-${b.size}`} className="flex justify-between gap-3">
              <span>{b.name}{b.size && ` (${b.size})`} × {b.qty}</span><span className="whitespace-nowrap">{rupees(b.price * b.qty)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between border-t border-ink/20 pt-4 font-semibold"><span>Total</span><span>{rupees(total)}</span></p>
        <button type="submit" disabled={pending} className={`${primary} mt-5 w-full`}>{pending ? "Placing order…" : "Place order"}</button>
        <p role="alert" className="mt-3 text-sm font-semibold text-red-800">{state.message}</p>
      </div>
    </form>
  );
}
