import { placeholder, portraits } from "./placeholder-images";

/**
 * Items pinned on the New Look photo. `x` and `y` are percentages of the photo,
 * so adjust them to sit on the right garment once you use your own image.
 * Names and prices are samples.
 */
export const lookbook = {
  image: portraits.suits,
  items: [
    { name: "White Formal Shirt", price: 3200, image: placeholder.shirt, x: 52, y: 32 },
    { name: "Ivory Wedding Suit", price: 24000, image: placeholder.suit, x: 36, y: 50 },
    { name: "Slim Fit Dress Trousers", price: 4500, image: placeholder.knit, x: 55, y: 76 },
  ],
};
