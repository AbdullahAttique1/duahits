// Suits shown for each skin tone. Styling suggestions, not rules: edit freely.
// To move a photo to another tone, move its line. Kaamil photos are
// owned by others: get permission or replace them before launch.
export type ToneId = "fair" | "wheatish" | "tan" | "deep";

export type Suit = { name: string; src: string };


export const tones: { id: ToneId; name: string; hex: string; advice: string; suits: Suit[] }[] = [
  {
    id: "fair", name: "Fair", hex: "#ebc7a6",
    advice: "Colours to look for: navy, charcoal and maroon.",
    suits: [
      { name: "Fair Look 1", src: "https://kaamil.com.pk/cdn/shop/files/KAAMIL_burgundy_04_full_outfit_1122x1402_473d4501-340a-4ac4-bf8b-dfb934e52c51.png?v=1792599994&width=900" },
      { name: "Fair Look 2", src: "https://kaamil.com.pk/cdn/shop/files/SkyBluePinstripes_NavyPleats.png?v=1794309757&width=900" },
      { name: "Fair Look 3", src: "https://kaamil.com.pk/cdn/shop/files/KAAMIL_burgundy_03_shirt_1122x1402_eb3e2541-62a9-4714-bd08-5d1a30ab7584.png?v=1792599994&width=900" },
    ],
  },
  {
    id: "wheatish", name: "Wheatish", hex: "#c99a6b",
    advice: "Colours to look for: navy, grey and burgundy.",
    suits: [
      { name: "Navy Two-Piece", src: "/images/hero-studio.jpg" },
      { name: "Wheatish Look 2", src: "https://kaamil.com.pk/cdn/shop/files/KAAMILBlueShirtandSteelTrousersEnsemble.png?v=1794308644&width=900" },
      { name: "Wheatish Look 3", src: "https://kaamil.com.pk/cdn/shop/files/light-grey-matte-henley-standing.png?v=1797936687&width=900" },
    ],
  },
  {
    id: "tan", name: "Tan / Brown", hex: "#a06c45",
    advice: "Colours to look for: cool grey and rich maroon.",
    suits: [
      { name: "Navy Three-Piece", src: "/images/hero-lounge.jpg" },
      { name: "Tan Look 2", src: "https://kaamil.com.pk/cdn/shop/files/Black_image1.png?v=1786840139&width=900" },
      { name: "Tan Look 3", src: "https://kaamil.com.pk/cdn/shop/files/ModernStreet-LuxeEditorialPortrait.png?v=1792599295&width=900" },
    ],
  },
  {
    id: "deep", name: "Deep", hex: "#6b432b",
    advice: "Colours to look for: camel, tan and maroon.",
    suits: [
      { name: "Charcoal Three-Piece", src: "/images/hero-office.jpg" },
      { name: "Deep Look 2", src: "https://kaamil.com.pk/cdn/shop/files/new_brown1.png?v=1790369916&width=900" },
      { name: "Deep Look 3", src: "https://kaamil.com.pk/cdn/shop/files/LuxuryCreamCable-KnitPortrait.png?v=1796659265&width=900" },
    ],
  },
];
