import { placeholder, portraits } from "./placeholder-images";

/**
 * Items pinned on the New Look photo. `x` and `y` are percentages of the photo,
 * so adjust them to sit on the right garment once you use your own image.
 * Names and prices are samples.
 */
export const lookbook = {
  image: portraits.suits,
  items: [
    { name: "White Formal Shirt", category: "shirts", price: 3200, image: placeholder.shirt, x: 52, y: 32 },
    { name: "Ivory Wedding Suit", category: "suits", price: 24000, image: placeholder.suit, x: 36, y: 50 },
    { name: "Leather Dress Belt", category: "belts", price: 1800, image: placeholder.belt, x: 55, y: 55 },
  ],
};
