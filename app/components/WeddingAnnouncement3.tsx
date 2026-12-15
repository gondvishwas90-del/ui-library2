"use client";

import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import SectionHeader from "./SectionHeader";

export default function WeddingAnnouncement3() {
  const [rsvped, setRsvped] = useState(false);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="03"
        title="WEDDING ANNOUNCEMENT 3 — DEVIKA & KABIR"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-gradient-to-br from-[#E8F0E8] via-[#F7F2E7] to-[#F5E6D3] flex items-center justify-center px-4">
          {/* Ambient 3D Gold & Emerald Sparkles */}
          <div className="pointer-events-none absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <Sparkles
                count={65}
                scale={[10, 6, 3]}
                size={2.3}
                speed={0.35}
                color="#2D5A3C"
              />
            </Canvas>
          </div>

          {/* Emerald & Gold-Foil Royal Plaque */}
          <div className="relative z-10 w-full max-w-[520px] rounded-3xl bg-[#FAF6EE]/95 border-2 border-[#2D5A3C]/30 p-8 sm:p-12 shadow-[0_28px_70px_rgba(45,90,60,0.16)] text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#2D5A3C] border-2 border-[#C8A25A] text-[#FAF6EE] flex items-center justify-center font-serif text-xl font-bold shadow-md">
              DK
            </div>

            <p className="mt-4 font-mono text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#E58B1E] font-bold">
              TOGETHER WITH THEIR FAMILIES
            </p>

            <h3 className="mt-3 font-serif italic text-4xl sm:text-5xl text-[#2D5A3C]">
              Devika &amp; Kabir
            </h3>

            <p className="mt-2 font-serif text-xs sm:text-sm text-[#4a3b2c]/85">
              Invite you to celebrate their wedding festivities
            </p>

            <div className="my-5 w-24 h-px mx-auto bg-[#C8A25A]/70" />

            <p className="font-serif text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#3d291a]">
              19TH &amp; 20TH FEBRUARY 2027
            </p>
            <p className="mt-1.5 font-mono text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#2D5A3C]">
              RAMBAGH PALACE · JAIPUR
            </p>

            <button
              type="button"
              onClick={() => setRsvped(true)}
              className="mt-6 px-7 py-2.5 rounded-full bg-[#2D5A3C] hover:bg-[#23472f] text-[#FAF6EE] text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              {rsvped ? "RSVP Confirmed ✓" : "Confirm Attendance"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
