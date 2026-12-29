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

type Photo = { src: string; credit?: string };

// Unsplash photos are free to use under the Unsplash License. They are examples,
// not Dua Fits products: replace them with your own product photos.
const unsplash = (id: string, credit: string): Photo => ({
  src: `https://images.unsplash.com/photo-${id}?fm=jpg&q=75&w=800&auto=format&fit=crop`,
  credit,
});

/** Photos for each colour button, keyed by the names in `garments`. */
export const garmentPhotos: Record<string, Photo[]> = {
  "Navy Suit": [{ src: "/images/hero-lounge.jpg" }, { src: "/images/hero-studio.jpg" }],
  "Charcoal Suit": [{ src: "/images/hero-office.jpg" }],
  "Camel Suit": [
    unsplash("1633193020624-67cd4dc6efcf", "Huzaifa Waheed"),
    unsplash("1673290932290-eb471c2b2b56", "Jeppe Mønster"),
  ],
  "White Shirt": [
    unsplash("1569128782402-d1ec3d0c1b1b", "Yogendra Singh"),
    unsplash("1567721571968-266680c30815", "Lumin"),
  ],
  "Sky Blue Shirt": [
    unsplash("1624835567150-0c530a20d8cc", "Mohamad Khosravi"),
    unsplash("1623975561175-6240c8a4ac39", "Mohamad Khosravi"),
    unsplash("1576533247967-79124db83e48", "Peter F. Wolf"),
  ],
  "Blush Pink Shirt": [
    unsplash("1647964413869-f75692052aff", "Dineshkumar M"),
    unsplash("1641288883869-c463bc6c2a58", "Alex Suprun"),
    unsplash("1760549562671-41d1fd0a07c3", "Bien'arts"),
  ],
  "Maroon Shirt": [
    unsplash("1566847816482-6fff3cc40bf1", "Emil Widlund"),
    unsplash("1793450198341-d2651cf4e5f0", "aljannatrakin"),
    unsplash("1793450198328-2731a3ff8026", "aljannatrakin"),
  ],
  "Mustard Shirt": [
    unsplash("1621973161486-23c49842330a", "Troy Spoelma"),
    unsplash("1633965389685-46bf705e23da", "Neer Hasan"),
  ],
  "Black Belt": [
    unsplash("1667284152843-024e91829ad3", "Vetrivel Viswanathar"),
    unsplash("1580053852056-f3992ab1e5e5", "Robert Laursoo"),
  ],
  "Brown Belt": [unsplash("1624222247344-550fb60583dc", "L S")],
};
