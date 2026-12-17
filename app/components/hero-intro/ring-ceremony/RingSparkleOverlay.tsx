"use client";

import React from "react";

const PETALS = [
  { left: "12%", delay: "-1s", time: "11s", dx: "22px", size: 14 },
  { left: "28%", delay: "-5s", time: "13s", dx: "-18px", size: 12 },
  { left: "52%", delay: "-3s", time: "12s", dx: "26px", size: 15 },
  { left: "74%", delay: "-8s", time: "14s", dx: "-22px", size: 13 },
  { left: "88%", delay: "-2s", time: "10.5s", dx: "-16px", size: 11 },
];

const CHANDELIER_MOTES = [
  { left: "34%", top: "14%", delay: "0.2s", time: "3.8s", mx: "8px" },
  { left: "48%", top: "11%", delay: "1.1s", time: "4.4s", mx: "-10px" },
  { left: "62%", top: "15%", delay: "0.7s", time: "4.1s", mx: "6px" },
  { left: "41%", top: "24%", delay: "1.8s", time: "4.8s", mx: "-8px" },
  { left: "57%", top: "22%", delay: "0.4s", time: "3.9s", mx: "9px" },
];

// Pixel-locked coordinates inside 1080x1920 scene-7-rings.webp
const RING_GLINTS = [
  { left: "44.1%", top: "61.3%", size: "8.2cqw", delay: "0s", time: "2.3s" },
  { left: "61.7%", top: "62.1%", size: "8.8cqw", delay: "0.85s", time: "2.6s" },
];

export function RingDiamondGlints() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {RING_GLINTS.map((g, idx) => (
        <div
          key={idx}
          className="rc-glint absolute -translate-x-1/2 -translate-y-1/2"
          style={{
            left: g.left,
            top: g.top,
            width: g.size,
            height: g.size,
            ["--rc-delay" as string]: g.delay,
            ["--rc-time" as string]: g.time,
          }}
        >
          <svg viewBox="0 0 64 64" className="h-full w-full">
            <defs>
              <radialGradient id={`rc-glow-${idx}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="35%" stopColor="#fff3cb" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#fff3cb" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="32" cy="32" r="24" fill={`url(#rc-glow-${idx})`} />
            <path
              d="M32 4 L35.2 28.8 L60 32 L35.2 35.2 L32 60 L28.8 35.2 L4 32 L28.8 28.8 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

export default function RingSparkleOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {/* Subtle Chandelier Shimmer Motes */}
      {CHANDELIER_MOTES.map((m, idx) => (
        <span
          key={idx}
          className="rc-mote absolute h-1.5 w-1.5 rounded-full bg-[#fff5d9] shadow-[0_0_8px_rgba(255,244,210,0.95)]"
          style={{
            left: m.left,
            top: m.top,
            ["--rc-delay" as string]: m.delay,
            ["--rc-time" as string]: m.time,
            ["--rc-mx" as string]: m.mx,
          }}
        />
      ))}

      {/* Soft Ivory-Blush Falling Petals */}
      {PETALS.map((p, idx) => (
        <span
          key={idx}
          className="rc-petal absolute top-0"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            ["--rc-delay" as string]: p.delay,
            ["--rc-time" as string]: p.time,
            ["--rc-dx" as string]: p.dx,
          }}
        >
          <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-sm">
            <path
              d="M12 2 C18 6 20 13 16 18 C13 21 9 21 6 17 C3 12 6 5 12 2 Z"
              fill="#f7e3db"
              opacity="0.88"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
