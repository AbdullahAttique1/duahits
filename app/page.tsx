import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <div className="relative">
        <Header />
        <main>
          <Hero />
        </main>
      </div>
    </>
  );
}
