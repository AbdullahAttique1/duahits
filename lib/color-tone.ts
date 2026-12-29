// Styling suggestions, not rules. Edit the ratings and tips to match your own advice.
export type ToneId = "fair" | "wheatish" | "tan" | "deep";
export type Verdict = "great" | "good" | "care";

export const tones: { id: ToneId; name: string; hex: string }[] = [
  { id: "fair", name: "Fair", hex: "#ebc7a6" },
  { id: "wheatish", name: "Wheatish", hex: "#c99a6b" },
  { id: "tan", name: "Tan / Brown", hex: "#a06c45" },
  { id: "deep", name: "Deep", hex: "#6b432b" },
];

export const verdictLabel: Record<Verdict, string> = {
  great: "Suits you",
  good: "Works well",
  care: "Wear with care",
};

export type Garment = {
  name: string;
  kind: "suit" | "shirt" | "belt";
  hex: string;
  /** One [verdict, reason or tip] pair per skin tone. */
  match: Record<ToneId, [Verdict, string]>;
};

export const garments: Garment[] = [
  { name: "Navy Suit", kind: "suit", hex: "#1f2a44", match: {
    fair: ["great", "Strong, clean contrast."],
    wheatish: ["great", "Sharp without looking harsh."],
    tan: ["great", "Rich and balanced."],
    deep: ["good", "Pair with a white shirt for contrast."] } },
  { name: "Charcoal Suit", kind: "suit", hex: "#36373a", match: {
    fair: ["great", "Crisp and formal."],
    wheatish: ["good", "Add a white or light blue shirt."],
    tan: ["good", "A colourful tie lifts it."],
    deep: ["good", "Keep the shirt bright."] } },
  { name: "Camel Suit", kind: "suit", hex: "#b08a5b", match: {
    fair: ["good", "Use a white or navy shirt."],
    wheatish: ["care", "Close to your skin colour; add a navy shirt."],
    tan: ["care", "Can blend in; break it up with white."],
    deep: ["great", "Warm, bright contrast."] } },
  { name: "White Shirt", kind: "shirt", hex: "#fbfaf6", match: {
    fair: ["good", "Wear under a dark jacket."],
    wheatish: ["great", "Fresh and bright."],
    tan: ["great", "Excellent contrast."],
    deep: ["great", "Stands out beautifully."] } },
  { name: "Sky Blue Shirt", kind: "shirt", hex: "#a9c8e8", match: {
    fair: ["great", "Soft and flattering."],
    wheatish: ["great", "An easy office choice."],
    tan: ["great", "Cool colour against warm skin."],
    deep: ["great", "Clear and lively."] } },
  { name: "Blush Pink Shirt", kind: "shirt", hex: "#edc3c6", match: {
    fair: ["care", "Can look washed out; add a navy jacket."],
    wheatish: ["good", "Nice with navy or charcoal."],
    tan: ["great", "Warm and confident."],
    deep: ["great", "Bright and elegant."] } },
  { name: "Maroon Shirt", kind: "shirt", hex: "#6d2231", match: {
    fair: ["great", "Deep colour, strong effect."],
    wheatish: ["great", "Rich and warm."],
    tan: ["good", "Best with a charcoal suit."],
    deep: ["care", "Can look dull; choose a brighter red."] } },
  { name: "Mustard Shirt", kind: "shirt", hex: "#c99a2e", match: {
    fair: ["care", "Yellow can drain fair skin."],
    wheatish: ["care", "Very close to warm undertones."],
    tan: ["good", "Try it with a navy jacket."],
    deep: ["great", "Glows against deep skin."] } },
  { name: "Black Belt", kind: "belt", hex: "#17171a", match: {
    fair: ["great", "Right with navy and charcoal."],
    wheatish: ["great", "Right with navy and charcoal."],
    tan: ["great", "Right with navy and charcoal."],
    deep: ["great", "Right with navy and charcoal."] } },
  { name: "Brown Belt", kind: "belt", hex: "#6f4528", match: {
    fair: ["great", "Warm detail with navy or camel."],
    wheatish: ["great", "Natural with navy or camel."],
    tan: ["good", "Match it to brown shoes."],
    deep: ["good", "A lighter tan shade stands out more."] } },
];

/**
 * Colour buttons and their photos. To add a colour, put photos in /public/images
 * and add an entry here. `garment` must match a name in `garments` above.
 */
export const colours = [
  { name: "Navy", hex: "#1f2a44", garment: "Navy Suit", photos: [
    { name: "Navy Three-Piece", src: "/images/hero-lounge.jpg" },
    { name: "Navy Two-Piece", src: "/images/hero-studio.jpg" },
  ] },
  { name: "Charcoal", hex: "#36373a", garment: "Charcoal Suit", photos: [
    { name: "Charcoal Three-Piece", src: "/images/hero-office.jpg" },
  ] },
];
