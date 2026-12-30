import { placeholder, portraits, wide } from "./placeholder-images";
import { productHref } from "./slug";

/** Which product page each photo opens. Edit the names to change a link. */
const links: Record<string, string> = {
  "/images/hero-lounge.jpg": "Navy Three-Piece",
  "/images/hero-office.jpg": "Charcoal Three-Piece",
  "/images/hero-studio.jpg": "Navy Two-Piece",
  [placeholder.coat]: "Camel Overcoat Blazer",
  [placeholder.shirt]: "White Formal Shirt",
  [placeholder.knit]: "Slim Fit Dress Trousers",
  [placeholder.wedding]: "Ivory Wedding Suit",
  [portraits.evening]: "Black Evening Blazer",
  [portraits.formal]: "Charcoal Two-Piece Suit",
  [portraits.suits]: "Charcoal Two-Piece Suit",
  [portraits.menu]: "Charcoal Two-Piece Suit",
  [wide.tailoring]: "Charcoal Two-Piece Suit",
};

export const photoHref = (src: string) => (links[src] ? productHref(links[src]) : "/shop");
