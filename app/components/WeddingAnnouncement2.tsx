"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import SectionHeader from "./SectionHeader";

type Beat = "crest" | "names" | "date";

export default function WeddingAnnouncement2() {
  const [beat, setBeat] = useState<Beat>("crest");
  const [foliageOpen, setFoliageOpen] = useState(false);

  useEffect(() => {
    const openTimer = setTimeout(() => setFoliageOpen(true), 350);
    const start = performance.now();
    const duration = 22270;

    const interval = setInterval(() => {
      const elapsed = (performance.now() - start) % duration;
      if (elapsed < 7000) setBeat("crest");
      else if (elapsed < 14000) setBeat("names");
      else setBeat("date");
    }, 250);

    return () => {
      clearTimeout(openTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="02"
        title="WEDDING ANNOUNCEMENT 2 — KIRAT & AMRIT"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-gradient-to-b from-[#CBE5F5] via-[#E6F2FA] to-[#F5EFE6] flex items-center justify-center px-4">
          {/* Ambient 3D Gold Sparkles */}
          <div className="pointer-events-none absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <Sparkles
                count={65}
                scale={[10, 6, 3]}
                size={2.2}
                speed={0.32}
                color="#C59B48"
              />
            </Canvas>
          </div>

          {/* Arched Ivory & Gold-Foil Medallion Card */}
          <div className="relative z-10 w-full max-w-[460px] h-[440px] sm:h-[500px] rounded-t-full rounded-b-2xl bg-white/85 backdrop-blur-sm border-2 border-[#C59B48]/55 shadow-[0_28px_65px_rgba(90,139,176,0.22)] flex flex-col items-center justify-center text-center px-8">
            {/* Beat 1: KA Monogram */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center px-8 transition-all duration-1000 ${
                beat === "crest"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#C59B48] bg-[#FAF6EE] flex items-center justify-center font-serif text-2xl sm:text-3xl font-bold text-[#C59B48] shadow-md">
                KA
              </div>
              <p className="mt-4 font-serif text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-[#5A8BB0]">
                KIRAT &amp; AMRIT
              </p>
            </div>

            {/* Beat 2: Save the Date & Couple Names */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center px-8 transition-all duration-1000 ${
                beat === "names"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <p className="font-serif italic text-3xl sm:text-4xl text-[#C59B48]">
                Save the Date
              </p>
              <p className="mt-2 font-mono text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#5A8BB0] font-semibold">
                FOR THE WEDDING OF
              </p>
              <h3 className="mt-3 font-serif italic text-3xl sm:text-4xl text-[#C59B48]">
                Kirat Kaur &amp; Amritpal Singh
              </h3>
            </div>

            {/* Beat 3: Date & Location */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center px-8 transition-all duration-1000 ${
                beat === "date"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <p className="font-serif italic text-3xl sm:text-4xl text-[#C59B48]">
                02 November&apos;26
              </p>
              <div className="my-3 w-24 h-px bg-[#C59B48]/70" />
              <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.28em] uppercase text-[#5A8BB0]">
                AMRITSAR
              </p>
              <p className="mt-2 font-serif italic text-xs sm:text-sm text-[#5A8BB0]">
                Formal invitation to follow
              </p>
            </div>
          </div>

          {/* Parting Green Foliage Curtains */}
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 z-30 bg-gradient-to-r from-[#3f5e42] via-[#567a59] to-[#6e8f6d] transition-transform duration-[1800ms] ease-out ${
              foliageOpen ? "-translate-x-full" : "translate-x-0"
            }`}
          />
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 z-30 bg-gradient-to-l from-[#3f5e42] via-[#567a59] to-[#6e8f6d] transition-transform duration-[1800ms] ease-out ${
              foliageOpen ? "translate-x-full" : "translate-x-0"
            }`}
          />
        </div>
      </div>
    </section>
  );
}
