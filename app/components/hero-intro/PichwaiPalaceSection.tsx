"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import PichwaiPalaceHero from "./pichwai-palace/PichwaiPalaceHero";

export default function PichwaiPalaceSection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="05"
        title="PICHWAI PALACE — WEDDING INTRODUCTION"
        description="Rajasthani Pichwai swans & lotus pond, starry Sangeet, Haldi terrace, animated Baraat & Reception gala"
      />
      <PichwaiPalaceHero />
    </div>
  );
}
