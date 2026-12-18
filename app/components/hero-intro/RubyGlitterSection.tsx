"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import RubyGlitterHero from "./ruby-glitter/RubyGlitterHero";

export default function RubyGlitterSection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="07"
        title="THE RUBY HOUR — GLITTER & LACE WEDDING INTRO"
        description="Interactive ruby glitter particle gust, spotlight ballroom reveal & sliding pearl-pinned letter inside bordeaux lace envelope"
      />
      <RubyGlitterHero />
    </div>
  );
}
