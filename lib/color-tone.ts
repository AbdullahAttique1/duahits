// Suits shown for each skin tone. Styling suggestions, not rules: edit freely.
// To move a photo to another tone, move its line. The photos belong to Kaamil
// (kaamil.com.pk): get permission or replace them before launch.
export type ToneId = "fair" | "wheatish" | "tan" | "deep";

export type Suit = { name: string; src: string };

const kaamil = (name: string, file: string, v: number): Suit =>
  ({ name, src: `https://kaamil.com.pk/cdn/shop/files/${file}.png?v=${v}&width=900` });

export const tones: { id: ToneId; name: string; hex: string; advice: string; suits: Suit[] }[] = [
  {
    id: "fair", name: "Fair", hex: "#ebc7a6",
    advice: "Colours to look for: navy, charcoal and maroon.",
    suits: [
      kaamil("Sky Blue and Navy", "SkyBluePinstripes_NavyPleats", 1794309757),
      kaamil("Burgundy Outfit", "KAAMIL_burgundy_04_full_outfit_1122x1402_473d4501-340a-4ac4-bf8b-dfb934e52c51", 1792599994),
      kaamil("Navy Pinstripes", "WhiteEmblem_NavyPinstripes", 1797250149),
      kaamil("Burgundy Shirt", "KAAMIL_burgundy_03_shirt_1122x1402_eb3e2541-62a9-4714-bd08-5d1a30ab7584", 1792599994),
      kaamil("Black Formal", "Branded-FreeBlackFormalwearArrangement", 1797329581),
    ],
  },
  {
    id: "wheatish", name: "Wheatish", hex: "#c99a6b",
    advice: "Colours to look for: navy, grey and burgundy.",
    suits: [
      kaamil("Blue and Steel", "KAAMILBlueShirtandSteelTrousersEnsemble", 1794308644),
      kaamil("Light Grey", "light-grey-matte-henley-standing", 1797936687),
      kaamil("Pinstripe", "SophisticatedPinstripeStudioPortrait", 1790868107),
      kaamil("Business Casual", "PolishedBusiness-CasualStudioPortrait", 1792508995),
      kaamil("Striped Shirt", "RelaxedStripedShirtMenswearPortrait", 1790868275),
    ],
  },
  {
    id: "tan", name: "Tan / Brown", hex: "#a06c45",
    advice: "Colours to look for: cool grey and rich maroon.",
    suits: [
      kaamil("Monochrome Tailoring", "MonochromeGurkhaTailoringEditorial-3", 1796915209),
      kaamil("Business Classic", "timeless_business_casual_look", 1796998183),
      kaamil("Modern Street", "ModernStreet-LuxeEditorialPortrait", 1792599295),
      kaamil("Black Look", "Black_image1", 1786840139),
      kaamil("Evening Look", "Moody_Luxe_Restaurant_Portrait", 1785935253),
    ],
  },
  {
    id: "deep", name: "Deep", hex: "#6b432b",
    advice: "Colours to look for: camel, tan and maroon.",
    suits: [
      kaamil("Olive Trousers", "SophisticatedOliveTrousersEditorialPortrait", 1796748479),
      kaamil("Cream Knit", "LuxuryCreamCable-KnitPortrait", 1796659265),
      kaamil("Brown Plaid", "BrownPlaidTieFashionPortrait", 1796661267),
      kaamil("Brown Look", "new_brown1", 1790369916),
      kaamil("Lobby Evening", "Contemplative_Evening_in_a_Luxury_Lobby", 1785938907),
    ],
  },
];
