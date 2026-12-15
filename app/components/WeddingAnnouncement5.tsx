"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import SectionHeader from "./SectionHeader";

export default function WeddingAnnouncement5() {
  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="05"
        title="WEDDING ANNOUNCEMENT 5 — COASTAL PHERAS"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-gradient-to-b from-[#CBE5F5] via-[#F5D5C8] to-[#F7E9D7] flex items-center justify-center px-4">
          {/* Ambient 3D Sunset Sparkles */}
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

          {/* Editorial Sundown Pheras Invitation Card */}
          <div className="relative z-10 w-full max-w-[540px] rounded-3xl bg-[#FAF6EE]/95 border-2 border-[#C8A25A]/60 p-8 sm:p-12 shadow-[0_28px_70px_rgba(158,74,71,0.16)] text-center">
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#9E4A47] font-bold">
              #KrusDhruLove
            </p>

            <h3 className="mt-2 font-serif italic text-4xl sm:text-5xl text-[#2d2118]">
              Eternal Knot
            </h3>
            <p className="mt-1.5 font-serif text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#C8A25A]">
              Sundown Wedding Pheras
            </p>

            <div className="my-5 w-24 h-px mx-auto bg-[#C8A25A]/60" />

            <div className="grid sm:grid-cols-2 gap-3 text-left">
              <div className="rounded-xl bg-[#F5EFE6] border border-[#C8A25A]/30 p-3.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9E4A47]">
                  3:00 PM · Baraat
                </p>
                <p className="mt-1 font-serif text-xs text-[#3d291a]">
                  North Pool to Nesma Courtyard
                </p>
              </div>
              <div className="rounded-xl bg-[#F5EFE6] border border-[#C8A25A]/30 p-3.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9E4A47]">
                  5:00 PM · Pheras
                </p>
                <p className="mt-1 font-serif text-xs text-[#3d291a]">
                  Baraat Welcome &amp; Wedding
                </p>
              </div>
            </div>

            <p className="mt-5 font-serif text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#3d291a]">
              1st February, 2026 · Nesma Courtyard
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
