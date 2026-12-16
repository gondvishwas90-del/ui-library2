"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import RoyalFestivitiesStory from "./royal-festivities/RoyalFestivitiesStory";
import RoyalFestivitiesCodeViewer from "./RoyalFestivitiesCodeViewer";

export default function RoyalFestivitiesSection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="01"
        title="THE ROYAL FESTIVITIES — SCROLL STORY TIMELINE"
        description="Scroll-driven vintage car track, 3-layer unrolling velvet scrolls & rotating corner mandalas"
      />
      <RoyalFestivitiesStory />
      <RoyalFestivitiesCodeViewer />
    </div>
  );
}
