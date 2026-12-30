"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Toast() {
  const [note, setNote] = useState<{ text: string; href: string; key: number } | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (e: Event) => {
      setNote({ ...(e as CustomEvent<{ text: string; href: string }>).detail, key: Date.now() });
      clearTimeout(timer);
      timer = setTimeout(() => setNote(null), 3500);
    };
    window.addEventListener("toast", show);
    return () => { window.removeEventListener("toast", show); clearTimeout(timer); };
  }, []);
  return (
    <div role="status" className="fixed inset-x-4 bottom-4 z-[60] sm:left-auto sm:w-80">
      {note && (
        <div key={note.key} className="flex items-center justify-between gap-3 rounded-xl bg-ink p-4 text-sm text-ivory shadow-2xl">
          <span>✓ {note.text}</span>
          <Link href={note.href} onClick={() => setNote(null)} className="underline">View</Link>
          <button type="button" aria-label="Close" onClick={() => setNote(null)}>✕</button>
        </div>
      )}
    </div>
  );
}
