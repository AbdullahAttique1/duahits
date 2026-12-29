import type { Garment } from "@/lib/color-tone";

/** Simple flat drawing tinted with the garment colour. */
export default function GarmentArt({ kind, hex }: Pick<Garment, "kind" | "hex">) {
  const line = { stroke: "#0e0e0e", strokeOpacity: 0.35, strokeWidth: 1.5, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 120 140" className="h-full w-full" aria-hidden="true">
      {kind === "suit" && (
        <g {...line}>
          <path d="M42 18 20 28 8 118h18l6-60v72h56V58l6 60h18l-12-90-22-10-18 12Z" fill={hex} />
          <path d="m42 18 18 66 18-66-18 12Z" fill="#f7f4ee" />
          <path d="m57 34 6 0 3 30-6 12-6-12Z" fill="#7b2b36" />
          <path d="m42 18-7 22 9 5-4 8 20 31M78 18l7 22-9 5 4 8-20 31" fill="none" />
          <circle cx="60" cy="94" r="2" fill="#0e0e0e" />
        </g>
      )}
      {kind === "shirt" && (
        <g {...line}>
          <path d="M44 18 22 28 10 112h16l8-58v76h52V54l8 58h16L98 28 76 18 60 30Z" fill={hex} />
          <path d="m44 18-6 14 14 9 8-11 8 11 14-9-6-14-16 8Z" fill={hex} />
          <path d="M60 30v100" fill="none" />
          {[48, 68, 88, 108].map((y) => <circle key={y} cx="64" cy={y} r="1.6" fill="#0e0e0e" />)}
        </g>
      )}
      {kind === "belt" && (
        <g {...line}>
          <path d="M6 60h94l14 10-14 10H6Z" fill={hex} />
          <rect x="18" y="52" width="28" height="36" rx="4" fill="none" stroke="#b9975b" strokeOpacity="1" strokeWidth="5" />
          <path d="M32 70h22" stroke="#b9975b" strokeOpacity="1" strokeWidth="4" />
          {[68, 80, 92].map((x) => <circle key={x} cx={x} cy="70" r="2" fill="#f7f4ee" />)}
        </g>
      )}
    </svg>
  );
}
