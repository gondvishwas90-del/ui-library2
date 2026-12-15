"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import SectionHeader from "./SectionHeader";
import waData from "../data/weddingAnnouncement1.json";

export default function WeddingAnnouncement1() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 250);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="01"
        title="WEDDING ANNOUNCEMENT 1 — AMAIRA & VIHAAN"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-gradient-to-br from-[#F7F1E7] via-[#EFE5D8] to-[#E5D5C3] flex items-center justify-center px-4">
          {/* Ambient 3D Gold Sparkles */}
          <div className="pointer-events-none absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <Sparkles
                count={70}
                scale={[10, 6, 3]}
                size={2.4}
                speed={0.35}
                color="#C8A25A"
              />
            </Canvas>
          </div>

          {/* Luxury Layered Cotton-Paper & Gold-Foil Stationery Suite */}
          <div
            className={`relative z-10 w-full max-w-[540px] bg-[#FAF6EE] border border-[#C8A25A]/50 p-8 sm:p-12 shadow-[0_30px_70px_rgba(61,41,26,0.16)] transition-all duration-1000 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {/* Inner Gold Foil Hairline Frame */}
            <div className="border border-[#C8A25A]/60 p-6 sm:p-10 text-center relative">
              {/* Wax Seal Crest */}
              <div className="w-12 h-12 mx-auto rounded-full bg-[#8B1A24] border-2 border-[#C8A25A] text-[#FAF6EE] flex items-center justify-center font-serif text-lg font-bold shadow-md">
                ॐ
              </div>

              <p className="mt-4 font-serif text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#6E825E] font-semibold">
                {waData.blessing}
              </p>

              <p className="mt-4 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#4a3425]/80">
                {waData.eyebrow}
              </p>

              <h3 className="mt-3 font-serif italic text-4xl sm:text-5xl text-[#C8A25A]">
                {waData.couple}
              </h3>

              <div className="my-5 w-20 h-px mx-auto bg-[#C8A25A]/60" />

              <p className="font-serif text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#3d291a]">
                {waData.dates}
              </p>
              <p className="mt-1.5 font-mono text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#6E8E9B]">
                {waData.venue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
