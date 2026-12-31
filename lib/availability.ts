/** Categories shown as "Coming soon". Empty this list to start selling them again. */
export const COMING_SOON = ["Blazers"];
export const isComingSoon = (category: string) => COMING_SOON.includes(category);
export const label = (category: string) => (category === "Trousers" ? "Pants" : category);
