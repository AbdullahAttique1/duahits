import type { Product } from "./products";

/** Photos from Pexels. Names and prices are samples: change them to your real stock. */
const url = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

const groups = [
  { category: "Shirts", name: "Formal Shirt", price: 3200, photos: [28010102, 28010104, 31526048, 9979231, 9298320, 2762098] },
  { category: "Trousers", name: "Formal Trousers", price: 4500, photos: [5103537, 15200104, 35171075, 11732718] },
  { category: "Belts", name: "Formal Belt", price: 1800, photos: [31367058, 31367059, 31323080, 31367060, 35392727, 35392734, 38053190, 38053178] },
];

export const pexelsProducts: Product[] = groups
  .flatMap((g) => g.photos.map((photo, i) => ({ name: `${g.name} ${i + 1}`, category: g.category, price: g.price, image: url(photo) })))
  .map((p, i) => ({ id: 301 + i, ...p }));
