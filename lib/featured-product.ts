import { placeholder, portraits } from "./placeholder-images";

/** Sample product. Replace the name, price, text, options and photos with real ones. */
export const featuredProduct = {
  name: "Charcoal Two-Piece Suit",
  price: 18500,
  text: "A clean, tailored two-piece for offices, weddings and dinners.",
  points: ["Notch lapel jacket", "Matching flat-front trousers", "Two-button front"],
  colours: [
    { name: "Charcoal", hex: "#36373a" },
    { name: "Navy", hex: "#1f2a44" },
    { name: "Camel", hex: "#a98457" },
  ],
  sizes: ["36", "38", "40", "42", "44", "46"],
  photos: [
    { src: placeholder.suit, alt: "Suit, front view", focus: "50% 20%" },
    { src: portraits.suits, alt: "Suit, second look", focus: "50% 20%" },
    { src: portraits.formal, alt: "Formal outfit", focus: "50% 30%" },
    { src: portraits.menu, alt: "Styled outfit", focus: "50% 30%" },
  ],
};
