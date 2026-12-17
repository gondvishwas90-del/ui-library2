"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import ShivaTempleHero from "./shiva-temple/ShivaTempleHero";

export default function ShivaTempleSection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="03"
        title="SHIVA TEMPLE BLESSING — HERO INTRODUCTION"
        description="Celestial Shiv-Parvati artwork, beach abhishekam, turquoise lotus family invite & temple ring mandap"
      />
      <ShivaTempleHero />
    </div>
  );
}
