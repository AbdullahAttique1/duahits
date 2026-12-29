import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NewArrivals from "@/components/NewArrivals";
import ShopByCategory from "@/components/ShopByCategory";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <div className="relative">
        <Header />
        <main>
          <Hero />
          <ShopByCategory />
          <NewArrivals />
        </main>
      </div>
    </>
  );
}
