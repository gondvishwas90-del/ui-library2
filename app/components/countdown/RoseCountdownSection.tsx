"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import RoseRomanceCountdown from "./rose-romance/RoseRomanceCountdown";

export default function RoseCountdownSection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="01"
        title="ROSÉ ROMANCE — FLORAL FLIP COUNTDOWN"
        description="Scalloped rose impasto plaque, 3-plane falling blossoms, live split-flap 3D tiles & parchment shell"
      />
      <RoseRomanceCountdown />
    </div>
  );
}
