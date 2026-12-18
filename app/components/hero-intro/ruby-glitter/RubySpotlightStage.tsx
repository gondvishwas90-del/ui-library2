"use client";

import React, { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function RubySpotlightStage() {
  const reduced = useReducedMotion();

  // Twinkling floating stardust sparkles drifting inside the upper & lower spotlight cone
  const motes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const y = 20 + seeded(i, 42) * 58;
        const beamLeft = 6 + (y - 18) * 0.08;
        const beamRight = 24 + (y - 18) * 1.1;
        const left = beamLeft + seeded(i, 41) * Math.max(12, beamRight - beamLeft);
        return {
          id: i,
          left: `${Math.min(92, left).toFixed(1)}%`,
          top: `${y.toFixed(1)}%`,
          size: (1.4 + seeded(i, 43) * 2.8).toFixed(1),
          dx: `${Math.round((seeded(i, 44) - 0.5) * 12)}px`,
          t: `${(2.4 + seeded(i, 45) * 2.6).toFixed(2)}s`,
          d: `${-(seeded(i, 46) * 3.5).toFixed(2)}s`,
          bright: seeded(i, 47) > 0.72,
        };
      }),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#120104]">
      {/* Exact Uploaded Spotlight & Embracing Couple Stage Layer */}
      <div
        className="absolute inset-x-0 bottom-[5.5%] z-0 flex justify-center overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.68) 14%, black 34%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.68) 14%, black 34%, black 92%, transparent 100%)",
        }}
      >
        <img
          src="/templates/hero-ruby-glitter/couple-stage.webp"
          alt="Bride and groom dancing inside rose-gold spotlight ring"
          className="h-auto w-full select-none object-cover"
          draggable={false}
        />
      </div>

      {/* Upper Beaded Crystal Tinsel Curtain Fringe in Top Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-0 h-[34%] opacity-28"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(243,220,174,0.42) 0px, rgba(243,220,174,0.42) 1px, transparent 1px, transparent 4.5px)",
          maskImage: "linear-gradient(to bottom, black 22%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 22%, transparent 100%)",
        }}
      />

      {/* Upper Conical Spotlight Continuation bridging Seamlessly to Stage Image */}
      <svg
        viewBox="0 0 400 711"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 z-10 h-full w-full"
      >
        <defs>
          <linearGradient id="rhUpperSpotBeam" x1="0.1" y1="0.12" x2="0.6" y2="0.85">
            <stop offset="0%" stopColor="#FFE0D0" stopOpacity="0.34" />
            <stop offset="48%" stopColor="#E68F82" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#D67C6E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Continuous beam cone originating near top-left above 'Kanishka' */}
        <polygon points="18,112 34,112 292,430 16,430" fill="url(#rhUpperSpotBeam)" />
        <line x1="18" y1="112" x2="292" y2="430" stroke="rgba(255,212,194,0.34)" strokeWidth="1.2" />
        <line x1="18" y1="112" x2="36" y2="540" stroke="rgba(255,212,194,0.32)" strokeWidth="1.2" />
      </svg>

      {/* Dark Crimson Theater Curtains framing Left & Right Outer Edges */}
      <div className="rh-curtain-left absolute inset-y-0 left-0 z-15 w-[4.5%]" />
      <div className="rh-curtain-right absolute inset-y-0 right-0 z-15 w-[4.5%]" />

      {/* Atmospheric Vignette Shade for Top Calligraphy Contrast + Seamless Plinth Base */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-15"
        style={{
          background:
            "linear-gradient(rgba(18,1,4,0.82) 0%, rgba(18,1,4,0.38) 32%, rgba(0,0,0,0) 52%, rgba(0,0,0,0) 84%, rgba(18,1,4,0.88) 100%)",
        }}
      />

      {/* Twinkling Rose-Gold Stardust Motes */}
      {!reduced &&
        motes.map((m) => (
          <span
            key={m.id}
            aria-hidden="true"
            className={`rh-spark absolute z-15 rounded-full ${
              m.bright
                ? "bg-white shadow-[0_0_8px_rgba(255,245,235,0.95)]"
                : "bg-[#ffe5d6] shadow-[0_0_5px_rgba(255,210,185,0.85)]"
            }`}
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              ["--rh-dx" as string]: m.dx,
              ["--rh-t" as string]: m.t,
              ["--rh-d" as string]: m.d,
            }}
          />
        ))}
    </div>
  );
}
