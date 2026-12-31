import { placeholder } from "./placeholder-images";

/**
 * Items pinned on the New Look photo. `x` and `y` are percentages of the photo,
 * so adjust them to sit on the right garment once you use your own image.
 * Names and prices are samples.
 */
export const lookbook = {
  image: placeholder.shirt,
  items: [
    { name: "White Formal Shirt", price: 3200, image: placeholder.shirt, x: 50, y: 29 },
    { name: "Brown Leather Belt", price: 1800, image: placeholder.belt, x: 49, y: 44 },
    { name: "Slim Fit Dress Trousers", price: 4500, image: placeholder.knit, x: 47, y: 68 },
  ],
};
