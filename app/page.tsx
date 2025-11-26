import Image from "next/image";
import HeroSection from "@/components/home/Herosection"; 
import BrandsRribbon from "@/components/home/BrandsRibbon";
import MostlySearched from "@/components/home/MostlySearched";
import StatsSection from "@/components/home/StatsSection";
import BriefAboutUs from "@/components/home/BriefAboutUs";
import Footer from "@/components/Footer";
import ReachOutToUs from "@/components/home/ReachOutToUs";
import JoinCommunity from "@/components/home/JoinCommunity";
import InstagramGallery from "@/components/home/InstagramGallery";

export default function Home() {

  return (
    <div className="bg-gray-50">
      <HeroSection />
      <BrandsRribbon />
      <MostlySearched />
      <StatsSection />
      <BriefAboutUs />
      <ReachOutToUs />
      <JoinCommunity />
      <InstagramGallery />
      <Footer />
    </div>
  );
}
