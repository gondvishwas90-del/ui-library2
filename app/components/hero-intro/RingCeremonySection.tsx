"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import RingCeremonyHero from "./ring-ceremony/RingCeremonyHero";

export default function RingCeremonySection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="01"
        title="ROYAL RING CEREMONY — HERO INTRODUCTION"
        description="7-chapter 3D aisle walk-in, chandelier sparkle, editable invitation arch & diamond ring reveal"
      />
      <RingCeremonyHero />
    </div>
  );
}
