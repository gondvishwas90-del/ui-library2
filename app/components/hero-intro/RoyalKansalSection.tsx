"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import RoyalKansalHero from "./royal-kansal/RoyalKansalHero";

export default function RoyalKansalSection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="02"
        title="ROYAL PALACE ENGAGEMENT — HERO INTRODUCTION"
        description="3D swinging palace doors, Ganesha lotus courtyard, carved sandstone invitation tablet & God Tikka ceremony"
      />
      <RoyalKansalHero />
    </div>
  );
}
