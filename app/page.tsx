"use client";

import React, { useState } from "react";
import Navbar, { Category } from "./components/Navbar";
import MughalWedding3D from "./components/MughalWedding3D";
import Housewarming3D from "./components/Housewarming3D";
import PalaceCourtyard3D from "./components/PalaceCourtyard3D";
import SaveTheDate3D from "./components/SaveTheDate3D";
import PortalDoor3D from "./components/PortalDoor3D";
import LakesideMandap3D from "./components/LakesideMandap3D";
import RoyalSaga3D from "./components/RoyalSaga3D";
import PastelLotus3D from "./components/PastelLotus3D";
import MehendiBazaar3D from "./components/MehendiBazaar3D";
import JaliCourtyard3D from "./components/JaliCourtyard3D";
import RadhaKrishnaSketch3D from "./components/RadhaKrishnaSketch3D";
import WeddingAnnouncement1 from "./components/WeddingAnnouncement1";
import WeddingAnnouncement2 from "./components/WeddingAnnouncement2";
import WeddingAnnouncement3 from "./components/WeddingAnnouncement3";
import WeddingAnnouncement4 from "./components/WeddingAnnouncement4";
import WeddingAnnouncement5 from "./components/WeddingAnnouncement5";
import SectionHeader from "./components/SectionHeader";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("HOME");

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <main className="w-full max-w-[1920px] mx-auto pb-32">
        {activeCategory === "HOME" ? (
          <>
            <MughalWedding3D />
            <Housewarming3D />
            <PalaceCourtyard3D />
            <SaveTheDate3D />
            <PortalDoor3D />
            <LakesideMandap3D />
            <RoyalSaga3D />
            <PastelLotus3D />
            <MehendiBazaar3D />
            <JaliCourtyard3D />
            <RadhaKrishnaSketch3D />
          </>
        ) : activeCategory === "WEDDING ANNOUNCEMENT" ? (
          <>
            <WeddingAnnouncement1 />
            <WeddingAnnouncement2 />
            <WeddingAnnouncement3 />
            <WeddingAnnouncement4 />
            <WeddingAnnouncement5 />
          </>
        ) : (
          <section className="w-full bg-white text-black border-b border-gray-200">
            <SectionHeader
              number="01"
              title={activeCategory}
              description={`Editorial ${activeCategory.toLowerCase()} UI patterns & components`}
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
                designed for modern editorial e-commerce.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("HOME")}
                className="mt-8 px-7 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                BACK TO HOME (20 SECTIONS)
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
