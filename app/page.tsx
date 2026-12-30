import { Suspense } from "react";
import CategorySections from "@/components/CategorySections";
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
import Reviews from "@/components/Reviews";
import SeasonBanner from "@/components/SeasonBanner";
import ShippingBanner from "@/components/ShippingBanner";
import ShopByCategory from "@/components/ShopByCategory";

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
          <ColorMatch />
          <ShopByCategory />
          <NewArrivals />
          <Suspense>
            <CategorySections />
          </Suspense>
          <NewLook />
          <ShippingBanner />
          <FeaturedProduct />
          <Features />
          <SeasonBanner />
          <Journal />
          <BrandStory />
          <CollectionBanner />
          <Gallery />
          <Reviews />
          <Faq />
        </main>
        <Footer />
      </div>
    </>
  );
}
