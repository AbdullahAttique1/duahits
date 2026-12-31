import type { Product } from "./products";

/** Shirt and trouser photos are temporary Kaamil links; belts are from Pexels. Names and prices are samples: change them to your real stock. */
const url = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

const groups = [
  { category: "Shirts", name: "Formal Shirt", price: 3200, photos: [
    "https://kaamil.com.pk/cdn/shop/files/RelaxedStripedShirtMenswearPortrait.png?v=1790868275&width=900",
    "https://kaamil.com.pk/cdn/shop/files/KAAMIL_burgundy_03_shirt_1122x1402_eb3e2541-62a9-4714-bd08-5d1a30ab7584.png?v=1792599994&width=900",
    "https://kaamil.com.pk/cdn/shop/files/BrownPlaidTieFashionPortrait.png?v=1796661267&width=900",
    "https://kaamil.com.pk/cdn/shop/files/PolishedBusiness-CasualStudioPortrait.png?v=1792508995&width=900",
    "https://kaamil.com.pk/cdn/shop/files/timeless_business_casual_look.png?v=1796998183&width=900",
    "https://kaamil.com.pk/cdn/shop/files/light-grey-matte-henley-standing.png?v=1797936687&width=900",
  ] },
  { category: "Trousers", name: "Formal Trousers", price: 4500, photos: [
    "https://kaamil.com.pk/cdn/shop/files/MonochromeGurkhaTailoringEditorial-3.png?v=1796915209&width=900",
    "https://kaamil.com.pk/cdn/shop/files/SophisticatedOliveTrousersEditorialPortrait.png?v=1796748479&width=900",
    "https://kaamil.com.pk/cdn/shop/files/KAAMILBlueShirtandSteelTrousersEnsemble.png?v=1794308644&width=900",
    "https://kaamil.com.pk/cdn/shop/files/SkyBluePinstripes_NavyPleats.png?v=1794309757&width=900",
  ] },
  { category: "Belts", name: "Formal Belt", price: 1800, photos: [31367058, 31367059, 31323080, 31367060, 35392727, 35392734, 38053190, 38053178] },
];

export const pexelsProducts: Product[] = groups
  .flatMap((g) => g.photos.map((photo, i) => ({ name: `${g.name} ${i + 1}`, category: g.category, price: g.price, image: typeof photo === "string" ? photo : url(photo) })))
  .map((p, i) => ({ id: 301 + i, ...p }));
