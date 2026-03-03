import AboutEventSection from "./components/AboutEventSection";
import CastArtistsSection from "./components/CastArtistsSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import MediaGallerySection from "./components/MediaGallerySection";
import StayUpdatedSection from "./components/StayUpdatedSection";
import TickerBanner from "./components/TickerBanner";
import USADebutSection from "./components/USADebutSection";

export default function App() {
  return (
    <div className="min-h-screen bg-midnight-blue text-white overflow-x-hidden">
      <HeroSection />
      <TickerBanner />
      <AboutEventSection />
      <CastArtistsSection />
      <MediaGallerySection />
      <USADebutSection />
      <StayUpdatedSection />
      <Footer />
    </div>
  );
}
