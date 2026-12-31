"use client";

import { useActionState } from "react";
import { findOrder } from "@/app/actions/shop";
import { input, primary } from "./ui";

export default function FindOrder() {
  const [state, action, pending] = useActionState(findOrder, { message: "" });
  return (
    <form action={action} className="mt-6 max-w-sm space-y-3">
      <input name="code" required aria-label="Order code" placeholder="Order code" className={input} />
      <input name="phone" required type="tel" aria-label="Mobile number" placeholder="Mobile number used on the order" className={input} />
      <button type="submit" disabled={pending} className={primary}>Find my order</button>
      <p role="alert" className="text-sm">{state.message}</p>
    </form>
  );
}
