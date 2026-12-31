// Hero photos live in /public/images. `background` matches each photo's backdrop;
// `light` switches the text to dark on pale backgrounds.
export const heroSlides = [
  {
    image: "/images/hero-lounge.jpg",
    background: "#2a1a12",
    light: false,
    eyebrow: "New Collection",
    title: ["Dress better.", "Work smarter."],
    text: "Sharp formalwear for men, made for long days and important rooms.",
    cta: "Shop the collection",
    href: "/shop",
  },
  {
    image: "/images/hero-office.jpg",
    background: "#eee5d8",
    light: true,
    eyebrow: "Occasion Wear",
    title: ["Made for", "the big day."],
    text: "Suits and blazers for weddings, events and everything after.",
    cta: "Explore blazers",
    href: "/shop?category=blazers",
  },
  {
    image: "/images/hero-studio.jpg",
    background: "#e8e9eb",
    light: true,
    eyebrow: "Everyday Formal",
    title: ["Crisp from", "nine to five."],
    text: "Sharp suits, crisp shirts and belts to finish the look.",
    cta: "Shop belts",
    href: "/shop?category=belts",
  },
];
