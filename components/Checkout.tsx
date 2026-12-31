"use client";

import Link from "next/link";
import { useState } from "react";
import { placeOrder } from "@/app/checkout/actions";
import { save, useList } from "@/lib/store";

const methods = [
  { id: "cod", name: "Cash on delivery (COD)", logo: "" },
  { id: "jazzcash", name: "JazzCash", logo: "/images/payments/jazzcash.png" },
  { id: "easypaisa", name: "Easypaisa", logo: "/images/payments/easypaisa.png" },
];
const field = "w-full border border-ink/20 bg-transparent p-3";

export default function Checkout() {
  const items = useList("cart");
  const [method, setMethod] = useState("cod");
  const [missing, setMissing] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [placed, setPlaced] = useState("");
  const [busy, setBusy] = useState(false);
  if (placed) return <p role="status">{placed}</p>;
  if (!items.length) return <p>Your bag is empty. <Link href="/shop" className="underline">Browse the shop</Link></p>;
  const total = items.reduce((n, i) => n + i.price * i.qty, 0);
  return (
    <form className="max-w-lg space-y-4" onSubmit={async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
      setBusy(true);
      setMessage("");
      try {
        const result = await placeOrder({ name: data.name, phone: data.phone, address: data.address, payment: method }, items);
        if (result.error) return setMessage(result.error);
        setPlaced(`Order #${result.id} received, total Rs ${result.total?.toLocaleString("en-PK")}. ${method === "cod" ? "Pay when it arrives." : "You have not paid yet. We will contact you about payment."}`);
        save("cart", [], "");
      } catch {
        setMessage("Connection problem. Your order may not have been saved.");
      } finally {
        setBusy(false);
      }
    }}>
      <input required name="name" aria-label="Full name" placeholder="Full name" autoComplete="name" className={field} />
      <input required name="phone" type="tel" pattern="03[0-9]{9}" title="11 digits, starting 03" aria-label="Mobile number" placeholder="03XXXXXXXXX" className={field} />
      <textarea required name="address" aria-label="Delivery address" placeholder="Delivery address" autoComplete="street-address" className={field} />
      <fieldset className="space-y-2">
        <legend className="mb-2 font-serif text-2xl">Payment method</legend>
        {methods.map((m) => (
          <label key={m.id} className="flex min-h-16 items-center gap-3 border border-ink/20 p-3">
            <input type="radio" name="payment" checked={method === m.id} onChange={() => { setMethod(m.id); setMessage(""); }} />
            <span className="flex-1">{m.name}</span>
            {m.logo && !missing.includes(m.id) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={m.logo} alt="" className="h-8 w-auto" onError={() => setMissing((x) => [...x, m.id])}
                ref={(img) => { if (img?.complete && !img.naturalWidth) setMissing((x) => x.includes(m.id) ? x : [...x, m.id]); }} />
            )}
          </label>
        ))}
      </fieldset>
      <p className="font-semibold">Total: Rs {total.toLocaleString("en-PK")}</p>
      <button type="submit" disabled={busy} className="w-full bg-ink py-3 text-ivory">{busy ? "Placing order…" : "Place order"}</button>
      <p role="status">{message}</p>
    </form>
  );
}
