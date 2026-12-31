import { placeholder } from "./placeholder-images";

/** Sample product. Replace the name, price, text, options and photos with real ones. */
export const featuredProduct = {
  name: "Charcoal Three-Piece Suit",
  price: 18500,
  text: "A clean, tailored three-piece for offices, weddings and dinners.",
  points: ["Notch lapel jacket", "Matching flat-front trousers", "Matching waistcoat"],
  colours: [
    { name: "Charcoal", hex: "#36373a" },
  ],
  sizes: ["36", "38", "40", "42", "44", "46"],
  photos: [
    { src: placeholder.suit, alt: "Charcoal three-piece suit", focus: "50% 20%" },
  ],
};
