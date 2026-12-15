"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import SectionHeader from "./SectionHeader";

export default function WeddingAnnouncement4() {
  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="04"
        title="WEDDING ANNOUNCEMENT 4 — ROYAL BARAAT"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-gradient-to-b from-[#FBF4EA] via-[#F7E9D7] to-[#EFE0CC] flex items-center justify-center px-4">
          {/* Ambient 3D Gold Sparkles */}
          <div className="pointer-events-none absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <Sparkles
                count={70}
                scale={[10, 6, 3]}
                size={2.3}
                speed={0.35}
                color="#C8A25A"
              />
            </Canvas>
          </div>

          {/* Royal Peacocks (Upper Corners) */}
          <span className="pointer-events-none absolute top-8 left-6 sm:left-16 text-4xl sm:text-6xl drop-shadow-md z-20 -scale-x-100">
            🦚
          </span>
          <span className="pointer-events-none absolute top-8 right-6 sm:right-16 text-4xl sm:text-6xl drop-shadow-md z-20">
            🦚
          </span>

          {/* Ceremonial Elephants & Swans (Lower Corners) */}
          <div className="pointer-events-none absolute bottom-5 left-6 sm:left-16 flex items-end gap-3 z-20">
            <span className="text-5xl sm:text-7xl drop-shadow-md -scale-x-100">
              🐘
            </span>
            <span className="text-3xl sm:text-4xl drop-shadow-sm -scale-x-100">
              🦢
            </span>
          </div>
          <div className="pointer-events-none absolute bottom-5 right-6 sm:right-16 flex items-end gap-3 z-20">
            <span className="text-3xl sm:text-4xl drop-shadow-sm">🦢</span>
            <span className="text-5xl sm:text-7xl drop-shadow-md">🐘</span>
          </div>

          {/* Centered Royal Baraat Stationery Plaque */}
          <div className="relative z-10 w-full max-w-[520px] rounded-t-full rounded-b-3xl bg-[#FAF6EE]/95 border-2 border-[#C8A25A]/65 p-8 sm:p-12 shadow-[0_28px_70px_rgba(122,20,30,0.14)] text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#9E2A2B] border-2 border-[#C8A25A] text-[#FAF6EE] flex items-center justify-center font-serif text-xl font-bold shadow-md">
              AV
            </div>

            <p className="mt-4 font-mono text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#9E2A2B] font-bold">
              THE ROYAL BARAAT &amp; WEDDING
            </p>

            <h3 className="mt-3 font-serif italic text-4xl sm:text-5xl text-[#3d291a]">
              Ananya &amp; Vikram
            </h3>

            <div className="my-5 w-24 h-px mx-auto bg-[#C8A25A]/70" />

            <p className="font-serif text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#3d291a]">
              25TH &amp; 26TH NOVEMBER 2026
            </p>
            <p className="mt-1.5 font-mono text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#9E2A2B]">
              UMAID BHAWAN PALACE · JODHPUR
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
