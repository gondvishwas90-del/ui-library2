"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import PeacockRoyalHero from "./peacock-royal/PeacockRoyalHero";

export default function PeacockRoyalSection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="04"
        title="PEACOCK ROYAL — WEDDING INTRODUCTION"
        description="Peacock feather palace doors, Ganesh jhula, parents introduction arch & 10-chapter sacred invitation"
      />
      <PeacockRoyalHero />
    </div>
  );
}
