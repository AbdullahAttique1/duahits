import { Suspense } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import BrandStory from "@/components/BrandStory";
import ColorMatch from "@/components/ColorMatch";
import CollectionBanner from "@/components/CollectionBanner";
import FeaturedProduct from "@/components/FeaturedProduct";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Journal from "@/components/Journal";
import NewArrivals from "@/components/NewArrivals";
import NewLook from "@/components/NewLook";
import PerfectFit from "@/components/PerfectFit";
import Reviews from "@/components/Reviews";
import SeasonBanner from "@/components/SeasonBanner";
import ShippingBanner from "@/components/ShippingBanner";
import ShopByCategory from "@/components/ShopByCategory";
import { getCatalogue } from "@/lib/products";

async function Colours() {
  const { products, isSample } = await getCatalogue();
  const tagged = isSample ? [] : products.map((p) => ({ slug: p.slug, name: p.name, src: p.image, tones: p.tones }));
  return <ColorMatch products={tagged} />;
}

async function Featured() {
  const { products } = await getCatalogue();
  return <FeaturedProduct item={products.find((p) => p.categorySlug === "suits") ?? products[0]} />;
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <AnnouncementBar />
      <div className="relative">
        <Header />
        <main id="main">
          <Hero />
          <Suspense fallback={<ColorMatch />}>
            <Colours />
          </Suspense>
          <ShopByCategory />
          <NewArrivals />
          <NewLook />
          <ShippingBanner />
          <Suspense fallback={null}>
            <Featured />
          </Suspense>
          <Features />
          <SeasonBanner />
          <Journal />
          <BrandStory />
          <CollectionBanner />
          <PerfectFit />
          <Gallery />
          <Reviews />
          <Faq />
        </main>
        <Footer />
      </div>
    </>
  );
}
