export type PaymentId = "cod" | "jazzcash" | "easypaisa";

export type PaymentMethod = { id: PaymentId; name: string; logo?: string; account?: string };

const commons = "https://commons.wikimedia.org/wiki/Special:FilePath/";

export const logos = {
  jazzcash: `${commons}JazzCash_logo_(2025).png`,
  easypaisa: `${commons}Easypaisa_Digital_Bank_logo.png`,
};

/** Server only. A wallet is offered once its number is set in the environment. */
export function paymentMethods(): PaymentMethod[] {
  return [
    { id: "cod", name: "Cash on delivery" },
    { id: "jazzcash", name: "JazzCash", logo: logos.jazzcash, account: process.env.JAZZCASH_NUMBER },
    { id: "easypaisa", name: "Easypaisa", logo: logos.easypaisa, account: process.env.EASYPAISA_NUMBER },
  ];
}
