// Suits shown for each skin tone. Styling suggestions, not rules: edit freely.
// To move a photo to another tone, move its line. Pinterest links are images
// owned by others: get permission or replace them before launch.
export type ToneId = "fair" | "wheatish" | "tan" | "deep";

export type Suit = { name: string; src: string };

const pin = (name: string, path: string): Suit => ({ name, src: `https://i.pinimg.com/${path}.jpg` });

export const tones: { id: ToneId; name: string; hex: string; advice: string; suits: Suit[] }[] = [
  {
    id: "fair", name: "Fair", hex: "#ebc7a6",
    advice: "Colours to look for: navy, charcoal and maroon.",
    suits: [
      pin("Fair Look 1", "736x/95/3b/a8/953ba89af3d8d43de46509c5415d77b9"),
      pin("Fair Look 2", "736x/a7/14/c3/a714c3eb0688bef4bf7c59f63a1623fe"),
      pin("Fair Look 3", "736x/20/ce/77/20ce77c9fc8cb175f7d8e49e61181284"),
    ],
  },
  {
    id: "wheatish", name: "Wheatish", hex: "#c99a6b",
    advice: "Colours to look for: navy, grey and burgundy.",
    suits: [
      { name: "Navy Two-Piece", src: "/images/hero-studio.jpg" },
      pin("Wheatish Look 2", "736x/10/69/cb/1069cb1ad741c9ed7c36a56df0fedb9c"),
      pin("Wheatish Look 3", "736x/39/bc/05/39bc0559fb7fa558d9493424d9ed30a4"),
    ],
  },
  {
    id: "tan", name: "Tan / Brown", hex: "#a06c45",
    advice: "Colours to look for: cool grey and rich maroon.",
    suits: [
      { name: "Navy Three-Piece", src: "/images/hero-lounge.jpg" },
      pin("Tan Look 2", "1200x/e4/14/84/e41484243865772e0189918810aa0446"),
      pin("Tan Look 3", "1200x/5e/f7/d5/5ef7d589449dbac43cea74e62696c5c9"),
    ],
  },
  {
    id: "deep", name: "Deep", hex: "#6b432b",
    advice: "Colours to look for: camel, tan and maroon.",
    suits: [
      { name: "Charcoal Three-Piece", src: "/images/hero-office.jpg" },
      pin("Deep Look 2", "736x/e6/7f/3d/e67f3dbcddb56c198f325ee7e4f721c9"),
      pin("Deep Look 3", "736x/43/2a/a2/432aa26780285ade5072c72bf4cebc13"),
    ],
  },
];
