import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dua Fits | Men's Formal Wear",
  description: "Trousers, shirts, blazers and suits for men.",
  openGraph: {
    title: "Dua Fits | Men's Formal Wear",
    description: "Trousers, shirts, blazers and suits for men.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
