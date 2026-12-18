"use client";

import React, { useState } from "react";
import Navbar, { CATEGORIES, Category } from "./components/Navbar";
import RoyalGateway from "./components/RoyalGateway";
import PadmaPaperGateway from "./components/PadmaPaperGateway";
import PearlKnotGateway from "./components/PearlKnotGateway";
import BloomGardenGateway from "./components/BloomGardenGateway";
import HousewarmingPinGateway from "./components/HousewarmingPinGateway";
import RoyalJharokhaPinGateway from "./components/RoyalJharokhaPinGateway";
import SagePalace3DGateway from "./components/SagePalace3DGateway";
import TropicalGardenPanoramaGateway from "./components/TropicalGardenPanoramaGateway";
import MarblePalace3DGateway from "./components/MarblePalace3DGateway";
import UdaivilasJharokhaGateway from "./components/UdaivilasJharokhaGateway";
import WeddingAnnouncement1 from "./components/WeddingAnnouncement1";
import WeddingAnnouncement2 from "./components/WeddingAnnouncement2";
import WeddingAnnouncement3 from "./components/WeddingAnnouncement3";
import WeddingAnnouncement4 from "./components/WeddingAnnouncement4";
import WeddingAnnouncement5 from "./components/WeddingAnnouncement5";
import RoyalFestivitiesSection from "./components/our-story/RoyalFestivitiesSection";
import RingCeremonySection from "./components/hero-intro/RingCeremonySection";
import RoyalKansalSection from "./components/hero-intro/RoyalKansalSection";
import ShivaTempleSection from "./components/hero-intro/ShivaTempleSection";
import RoseCountdownSection from "./components/countdown/RoseCountdownSection";
import PeacockRoyalSection from "./components/bride-groom/PeacockRoyalSection";
import PichwaiPalaceSection from "./components/hero-intro/PichwaiPalaceSection";
import RoyalEmeraldSection from "./components/hero-intro/RoyalEmeraldSection";
import RubyGlitterSection from "./components/hero-intro/RubyGlitterSection";
import SectionHeader from "./components/SectionHeader";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("WELCOME GATE");

  const handleSelectCategory = (category: Category) => {
    setActiveCategory(category);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />
      <main className="w-full max-w-[1920px] mx-auto pb-32">
        {activeCategory === "WELCOME GATE" ? (
          <>
            <RoyalGateway />
            <PadmaPaperGateway />
            <PearlKnotGateway />
            <BloomGardenGateway />
            <HousewarmingPinGateway />
            <RoyalJharokhaPinGateway />
            <SagePalace3DGateway />
            <TropicalGardenPanoramaGateway />
            <MarblePalace3DGateway />
            <UdaivilasJharokhaGateway />
          </>
        ) : activeCategory === "HERO / WEDDING INTRODUCTION" ? (
          <>
            <RingCeremonySection />
            <RoyalKansalSection />
            <ShivaTempleSection />
            <PeacockRoyalSection />
            <PichwaiPalaceSection />
            <RoyalEmeraldSection />
            <RubyGlitterSection />
          </>
        ) : activeCategory === "WEDDING ANNOUNCEMENT" ? (
          <>
            <WeddingAnnouncement1 />
            <WeddingAnnouncement2 />
            <WeddingAnnouncement3 />
            <WeddingAnnouncement4 />
            <WeddingAnnouncement5 />
          </>
        ) : activeCategory === "OUR STORY" ? (
          <>
            <RoyalFestivitiesSection />
          </>
        ) : activeCategory === "WEDDING COUNTDOWN" ? (
          <>
            <RoseCountdownSection />
          </>
        ) : (
          <section className="w-full bg-white text-black border-b border-gray-200">
            <SectionHeader
              number={String(CATEGORIES.indexOf(activeCategory) + 1).padStart(2, "0")}
              title={activeCategory}
              description={`Wedding ${activeCategory.toLowerCase()} UI patterns & components`}
            />
            <div className="px-6 lg:px-14 py-24 flex flex-col items-center text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-500">
                CATEGORY SHOWCASE
              </span>
              <h2 className="mt-4 text-5xl sm:text-7xl font-black uppercase tracking-tighter">
                {activeCategory}
              </h2>
              <p className="mt-4 max-w-md text-sm text-gray-600">
                Minimalist, high-contrast {activeCategory.toLowerCase()} layouts
                designed for modern digital wedding invitations.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("WELCOME GATE")}
                className="mt-8 px-7 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                BACK TO WELCOME GATE
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
