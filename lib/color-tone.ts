// Suits shown for each skin tone. Styling suggestions, not rules: edit freely.
// Photos with a `credit` are Unsplash examples (Unsplash License), not Dua Fits
// products. Replace them with your own photos from /public/images.
export type ToneId = "fair" | "wheatish" | "tan" | "deep";

export type Suit = { name: string; src: string; credit?: string };

const unsplash = (name: string, id: string, credit: string): Suit => ({
  name,
  src: `https://images.unsplash.com/photo-${id}?fm=jpg&q=75&w=800&auto=format&fit=crop`,
  credit,
});

export const tones: { id: ToneId; name: string; hex: string; advice: string; suits: Suit[] }[] = [
  {
    id: "fair", name: "Fair", hex: "#ebc7a6",
    advice: "Deep colours give fair skin a clean contrast: navy, charcoal and maroon.",
    suits: [
      { name: "Navy Three-Piece", src: "/images/hero-lounge.jpg" },
      { name: "Charcoal Three-Piece", src: "/images/hero-office.jpg" },
      unsplash("Maroon Suit", "1562230480-26fed8d2f205", "Elvis Bekmanis"),
    ],
  },
  {
    id: "wheatish", name: "Wheatish", hex: "#c99a6b",
    advice: "Navy, grey and burgundy sit well on wheatish skin.",
    suits: [
      { name: "Navy Two-Piece", src: "/images/hero-studio.jpg" },
      unsplash("Grey Suit", "1601730263526-229807bd34cc", "Hamid Roshaan"),
      unsplash("Burgundy Suit", "1789207010210-441345f6c6bf", "ALIREZA Pandkhahi"),
    ],
  },
  {
    id: "tan", name: "Tan / Brown", hex: "#a06c45",
    advice: "Cool greys and rich maroon stand out against tan skin.",
    suits: [
      unsplash("Grey Two-Piece", "1726051810799-cb6c9a057236", "Noman Khan"),
      unsplash("Maroon Blazer", "1493146146946-e907f69cdf23", "Heng Films"),
      unsplash("Grey Formal Suit", "1615464867300-6d74f8e40cc1", "Sj Suraj"),
    ],
  },
  {
    id: "deep", name: "Deep", hex: "#6b432b",
    advice: "Warm, bright shades such as camel and maroon glow on deep skin.",
    suits: [
      unsplash("Camel Suit", "1633193020624-67cd4dc6efcf", "Huzaifa Waheed"),
      unsplash("Tan Suit", "1673290932290-eb471c2b2b56", "Jeppe Mønster"),
      unsplash("Maroon Dinner Suit", "1769636929231-3cd7f853d038", "Jadon Johnson"),
    ],
  },
];
