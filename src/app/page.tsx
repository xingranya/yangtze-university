import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import NewsSection from "@/components/NewsSection";
import QuickNews from "@/components/QuickNews";
import AcademicNotice from "@/components/AcademicNotice";
import CampusMedia from "@/components/CampusMedia";
import CharacterSection from "@/components/CharacterSection";
import QuickLinks from "@/components/QuickLinks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroBanner />
      <NewsSection />
      <QuickNews />
      <AcademicNotice />
      <CampusMedia />
      <CharacterSection />
      <QuickLinks />
      <Footer />
    </main>
  );
}
