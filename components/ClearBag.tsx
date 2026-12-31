"use client";

import { useEffect } from "react";
import { clearBag } from "@/lib/store";

/** Empties the bag once, on the page shown right after ordering. */
export default function ClearBag({ code }: { code: string }) {
  useEffect(() => {
    try {
      if (localStorage.getItem("duafits-ordered") === code) return;
      localStorage.setItem("duafits-ordered", code);
    } catch { /* storage blocked: clear anyway */ }
    clearBag();
  }, [code]);
  return null;
}
