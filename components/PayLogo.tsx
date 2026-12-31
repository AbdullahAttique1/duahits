"use client";

import { useState } from "react";

/** The wallet's logo, or its name if the picture does not load. */
export default function PayLogo({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="text-sm font-semibold">{name}</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={name} referrerPolicy="no-referrer" className="h-8 w-auto max-w-32 object-contain"
      ref={(el) => { if (el?.complete && !el.naturalWidth) setFailed(true); }}
      onError={() => setFailed(true)} />
  );
}
