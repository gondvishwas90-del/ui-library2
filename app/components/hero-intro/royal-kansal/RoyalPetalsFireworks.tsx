"use client";

import React from "react";

interface RoyalPetalsFireworksProps {
  mode: "night" | "petals" | "none";
}

const PETALS = [
  { left: "8%", delay: "-1.2s", time: "7.8s", dx: "26px", size: 17, color: "#d61c3c" },
  { left: "21%", delay: "-4.5s", time: "8.8s", dx: "-20px", size: 15, color: "#f28aa8" },
  { left: "34%", delay: "-2.1s", time: "9.4s", dx: "22px", size: 18, color: "#f59e0b" },
  { left: "48%", delay: "-6.0s", time: "8.2s", dx: "-26px", size: 16, color: "#e11d48" },
  { left: "63%", delay: "-0.7s", time: "8.9s", dx: "24px", size: 17, color: "#f472b6" },
  { left: "77%", delay: "-3.4s", time: "7.6s", dx: "-22px", size: 15, color: "#f59e0b" },
  { left: "90%", delay: "-5.2s", time: "9.1s", dx: "-18px", size: 16, color: "#be123c" },
];

const SPARKLES = [
  { left: "16%", top: "14%", delay: "0s", time: "2.8s" },
  { left: "28%", top: "8%", delay: "0.7s", time: "3.4s" },
  { left: "50%", top: "10%", delay: "1.2s", time: "3.0s" },
  { left: "72%", top: "9%", delay: "0.4s", time: "3.6s" },
  { left: "84%", top: "15%", delay: "1.6s", time: "2.9s" },
  { left: "50%", top: "55%", delay: "0.9s", time: "2.6s" },
];

export default function RoyalPetalsFireworks({
  mode,
}: RoyalPetalsFireworksProps) {
  if (mode === "none") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {mode === "night" &&
        SPARKLES.map((s, idx) => (
          <span
            key={idx}
            className="rk-sparkle absolute h-2 w-2 rounded-full bg-[#ffe8aa] shadow-[0_0_10px_rgba(255,224,140,0.95)]"
            style={{
              left: s.left,
              top: s.top,
              ["--rk-delay" as string]: s.delay,
              ["--rk-time" as string]: s.time,
            }}
          />
        ))}

      {mode === "petals" &&
        PETALS.map((p, idx) => (
          <span
            key={idx}
            className="rk-petal absolute top-0"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              ["--rk-delay" as string]: p.delay,
              ["--rk-time" as string]: p.time,
              ["--rk-dx" as string]: p.dx,
            }}
          >
            <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-sm">
              <path
                d="M12 2 C19 6 21 13 17 18 C14 22 9 22 6 17 C3 12 6 5 12 2 Z"
                fill={p.color}
                opacity="0.88"
              />
            </svg>
          </span>
        ))}
    </div>
  );
}
