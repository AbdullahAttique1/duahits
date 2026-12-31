import Footer from "./Footer";
import Header from "./Header";

/** Header and footer for every page except the home page. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <Header />
      <main id="main" className="mx-auto min-h-svh max-w-7xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32">{children}</main>
      <Footer />
    </div>
  );
}
