"use client";

import React from "react";
import SectionHeader from "../SectionHeader";
import RoyalEmeraldIntro from "./royal-emerald/RoyalEmeraldIntro";

export default function RoyalEmeraldSection() {
  return (
    <div className="w-full border-b border-gray-200 bg-white text-black">
      <SectionHeader
        number="06"
        title="ROYAL EMERALD — WEDDING INTRODUCTION"
        description="Sculpted sage-emerald & gold bas-relief couple cartouche + Mughal ogee welcome arch (Allura, Dancing Script & Cormorant)"
      />
      <RoyalEmeraldIntro />
    </div>
  );
}
