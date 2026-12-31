import { placeholder, portraits, wide } from "./placeholder-images";
import { productHref } from "./slug";

/** Which product page each photo opens. Edit the names to change a link. */
const links: Record<string, string> = {
  "/images/hero-lounge.jpg": "Navy Three-Piece",
  "/images/hero-office.jpg": "Charcoal Three-Piece",
  "/images/hero-studio.jpg": "Navy Two-Piece",
  [placeholder.shirt]: "White Formal Shirt",
  [placeholder.knit]: "Slim Fit Dress Trousers",
  [portraits.formal]: "Formal Shirt 2",
  [portraits.suits]: "Formal Trousers 3",
  [wide.tailoring]: "Formal Trousers 1",
};

export const photoHref = (src: string) => (links[src] ? productHref(links[src]) : "/shop");
