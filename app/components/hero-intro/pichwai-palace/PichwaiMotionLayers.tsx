"use client";

import React, { useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import type { PichwaiSceneKind } from "./pichwaiPalaceData";

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function BaraatProcessionSvg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[71.5%] z-20 h-[12.5%] overflow-hidden"
    >
      <div className="pw-baraat-march h-full w-[92%] mx-auto">
        <svg
          viewBox="0 0 460 118"
          fill="none"
          className="pw-baraat-bounce h-full w-auto"
          preserveAspectRatio="xMidYMax meet"
        >
          {/* Soft cobble ground shadows */}
          <ellipse cx="42" cy="108" rx="18" ry="4" fill="rgba(22,26,20,0.34)" />
          <ellipse cx="145" cy="108" rx="46" ry="6" fill="rgba(22,26,20,0.4)" />
          <ellipse cx="255" cy="108" rx="18" ry="4" fill="rgba(22,26,20,0.34)" />
          <ellipse cx="335" cy="108" rx="18" ry="4" fill="rgba(22,26,20,0.34)" />
          <ellipse cx="412" cy="108" rx="18" ry="4" fill="rgba(22,26,20,0.34)" />

          {/* 1. Rear Curved-Horn (Ranasingha) Musician */}
          <g transform="translate(22 50)">
            {/* Legs */}
            <path d="M16 40L11 55M24 40L30 55" stroke="#DFE5DF" strokeWidth="4.2" strokeLinecap="round" />
            {/* White Angarkha robe & red waistband */}
            <path d="M12 18L28 18L33 43L7 43Z" fill="#EDF0E8" stroke="#4D544A" strokeWidth="0.9" />
            <rect x="13" y="29" width="14" height="4" fill="#9E2412" />
            {/* Head & orange safa */}
            <circle cx="20" cy="12" r="5" fill="#B57952" />
            <path d="M13 10C13 5 26 4 27 10Z" fill="#C94B1A" />
            {/* Curved Gold Horn */}
            <path
              d="M23 13C30 13 38 6 40 -2C35 1 30 7 25 11Z"
              fill="#D4A62A"
              stroke="#7A5610"
              strokeWidth="0.8"
            />
          </g>

          {/* 2. Decorated Royal Elephant + Howdah Canopy + Groom/Rider */}
          <g transform="translate(94 8)">
            {/* Legs */}
            <rect x="26" y="72" width="11" height="26" rx="4" fill="#5A5C5E" />
            <rect x="42" y="72" width="11" height="26" rx="4" fill="#494B4D" />
            <rect x="66" y="72" width="11" height="26" rx="4" fill="#5A5C5E" />
            <rect x="81" y="70" width="11" height="26" rx="4" fill="#494B4D" />
            {/* Anklets */}
            <rect x="26" y="92" width="11" height="3" fill="#E3B94B" />
            <rect x="66" y="92" width="11" height="3" fill="#E3B94B" />
            {/* Body & Trunk */}
            <ellipse cx="56" cy="59" rx="35" ry="23" fill="#5E6163" />
            <circle cx="88" cy="53" r="16" fill="#5E6163" />
            <path
              d="M96 58C105 66 105 84 114 86C110 90 100 84 95 72C93 66 91 63 89 61Z"
              fill="#5A5C5E"
            />
            {/* Ivories / Tusks */}
            <path d="M97 65C105 66 112 63 115 58C110 61 103 62 96 62Z" fill="#FFF7E2" />
            {/* Decorative Pichwai gold forehead/trunk motifs */}
            <circle cx="91" cy="46" r="2.2" fill="#E6B83A" />
            <circle cx="94" cy="52" r="1.5" fill="#E6B83A" />
            <circle cx="99" cy="68" r="1.4" fill="#E6B83A" />
            {/* Ear */}
            <ellipse cx="80" cy="52" rx="7" ry="11" fill="#4E5052" />

            {/* Crimson & Gold Brocade Jhool Blanket */}
            <path
              d="M27 42H78V76C69 73 61 73 53 76C45 73 36 73 27 76Z"
              fill="#7F1E00"
              stroke="#E5B94C"
              strokeWidth="2"
            />
            <rect x="33" y="48" width="39" height="19" fill="none" stroke="#E5B94C" strokeWidth="1" strokeDasharray="3 2" />

            {/* Golden Royal Howdah Canopy */}
            <path d="M31 38H74V44H31Z" fill="#C99628" stroke="#6E4A0D" strokeWidth="0.9" />
            <line x1="35" y1="18" x2="35" y2="38" stroke="#D9A83B" strokeWidth="2.4" />
            <line x1="70" y1="18" x2="70" y2="38" stroke="#D9A83B" strokeWidth="2.4" />
            <path
              d="M27 18C38 5 67 5 78 18Z"
              fill="#D4A234"
              stroke="#7A5210"
              strokeWidth="1"
            />
            <path d="M52.5 4L55 8H50Z" fill="#E6BA4E" />

            {/* Seated Rider / Herald on Elephant Neck */}
            <path d="M77 25L89 25L91 41L75 41Z" fill="#F2EFE4" />
            <circle cx="83" cy="20" r="4.5" fill="#B57952" />
            <path d="M77 18C78 14 88 14 89 18Z" fill="#B92C16" />
            <path d="M87 21C94 21 99 15 101 8C96 11 92 16 88 19Z" fill="#D4A62A" />
          </g>

          {/* 3. First Dancing Dhol Drummer */}
          <g transform="translate(232 48)">
            <path d="M18 42L10 56M25 42L33 54" stroke="#DFE5DF" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M12 18L30 18L34 44L8 44Z" fill="#F2F0E4" stroke="#4D544A" strokeWidth="0.9" />
            <rect x="13" y="29" width="16" height="3.5" fill="#9E2412" />
            <circle cx="21" cy="11" r="5" fill="#B57952" />
            <path d="M14 10C14 4 27 4 28 10Z" fill="#C94B1A" />
            {/* Dhol Barrel */}
            <rect x="10" y="27" width="22" height="12" rx="3" transform="rotate(-12 21 33)" fill="#6E260E" stroke="#E5B94C" strokeWidth="1" />
            <line x1="7" y1="22" x2="14" y2="30" stroke="#3D1C0B" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="35" y1="20" x2="29" y2="28" stroke="#3D1C0B" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* 4. Second Dancing Dhol Drummer */}
          <g transform="translate(312 49)">
            <path d="M17 42L11 55M25 42L32 56" stroke="#DFE5DF" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M12 18L30 18L34 44L8 44Z" fill="#F2F0E4" stroke="#4D544A" strokeWidth="0.9" />
            <rect x="13" y="29" width="16" height="3.5" fill="#9E2412" />
            <circle cx="21" cy="11" r="5" fill="#B57952" />
            <path d="M14 10C14 4 27 4 28 10Z" fill="#C94B1A" />
            <rect x="11" y="27" width="21" height="11.5" rx="3" transform="rotate(10 21 33)" fill="#6E260E" stroke="#E5B94C" strokeWidth="1" />
            <line x1="8" y1="21" x2="14" y2="29" stroke="#3D1C0B" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="35" y1="22" x2="29" y2="30" stroke="#3D1C0B" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* 5. Lead Curved-Horn Player */}
          <g transform="translate(390 50)">
            <path d="M16 40L11 55M24 40L30 55" stroke="#DFE5DF" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M12 18L28 18L33 43L7 43Z" fill="#EDF0E8" stroke="#4D544A" strokeWidth="0.9" />
            <rect x="13" y="29" width="14" height="4" fill="#9E2412" />
            <circle cx="20" cy="12" r="5" fill="#B57952" />
            <path d="M13 10C13 5 26 4 27 10Z" fill="#C94B1A" />
            <path
              d="M23 13C30 13 38 6 40 -2C35 1 30 7 25 11Z"
              fill="#D4A62A"
              stroke="#7A5610"
              strokeWidth="0.8"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function PichwaiAmbientLayer({ kind }: { kind: PichwaiSceneKind }) {
  const reduced = useReducedMotion();

  const stars = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${Math.round(5 + seeded(i, 7) * 90)}%`,
        top: `${Math.round(5 + seeded(i, 8) * 46)}%`,
        size: Math.round(2 + seeded(i, 9) * 2.5),
        t: `${(2.2 + seeded(i, 10) * 2.2).toFixed(2)}s`,
        d: `${-(seeded(i, 11) * 3).toFixed(2)}s`,
      })),
    []
  );

  const petals = useMemo(() => {
    const palette =
      kind === "haldi"
        ? ["#F5B727", "#E69B17", "#FCE181"]
        : kind === "swans-pond" || kind === "couple-intro"
          ? ["#EFE4C2", "#E6D29A", "#FFF5D6"]
          : null;
    if (!palette) return [];
    return Array.from({ length: 9 }, (_, i) => ({
      id: i,
      left: `${Math.round(8 + seeded(i, 21) * 84)}%`,
      size: Math.round(8 + seeded(i, 22) * 6),
      dx: `${Math.round((seeded(i, 23) - 0.35) * 42)}px`,
      t: `${(7.5 + seeded(i, 24) * 5).toFixed(2)}s`,
      d: `${-(seeded(i, 25) * 8).toFixed(2)}s`,
      o: (0.6 + seeded(i, 26) * 0.28).toFixed(2),
      color: palette[i % palette.length],
    }));
  }, [kind]);

  const butterflies = useMemo(
    () => [
      { left: "21%", top: "14%", t: "4.2s", d: "-0.8s", scale: 1 },
      { left: "34%", top: "17%", t: "3.8s", d: "-2.1s", scale: 0.85 },
      { left: "66%", top: "15.5%", t: "4.5s", d: "-1.4s", scale: 0.9 },
      { left: "78%", top: "13.5%", t: "3.9s", d: "-0.4s", scale: 1 },
    ],
    []
  );

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-15 overflow-hidden [container-type:size]"
    >
      {/* Silhouette Birds gliding softly across upper-left in Swans / Couple scenes */}
      {(kind === "swans-pond" || kind === "couple-intro") && (
        <svg
          viewBox="0 0 120 55"
          fill="none"
          className="pw-birds absolute left-[4%] top-[12%] w-[24cqw] opacity-80"
        >
          {[
            [18, 22, 1],
            [36, 14, 0.85],
            [48, 28, 0.78],
            [68, 18, 0.72],
            [82, 26, 0.65],
          ].map(([x, y, s], idx) => (
            <path
              key={idx}
              d={`M${x} ${y} C${x + 4 * s} ${y - 4 * s}, ${x + 8 * s} ${y - 3 * s}, ${x + 10 * s} ${y} C${x + 12 * s} ${y - 3 * s}, ${x + 16 * s} ${y - 4 * s}, ${x + 20 * s} ${y}`}
              stroke="#2C4246"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}

      {/* Twinkling stars for Sangeet Night sky */}
      {kind === "sangeet" &&
        stars.map((s) => (
          <span
            key={s.id}
            className="pw-star absolute rounded-full bg-[#FFFFC1] shadow-[0_0_6px_rgba(255,255,193,0.9)]"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              ["--pw-t" as string]: s.t,
              ["--pw-d" as string]: s.d,
            }}
          />
        ))}

      {/* Fluttering butterflies beneath top Amaltas canopy during Wedding Baraat */}
      {kind === "wedding-baraat" &&
        butterflies.map((b, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 18"
            className="pw-butterfly absolute"
            style={{
              left: b.left,
              top: b.top,
              width: `${Math.round(16 * b.scale)}px`,
              height: `${Math.round(12 * b.scale)}px`,
              ["--pw-t" as string]: b.t,
              ["--pw-d" as string]: b.d,
            }}
          >
            <ellipse cx="7" cy="7" rx="5.2" ry="4" transform="rotate(-24 7 7)" fill="#E6BC26" stroke="#2D2812" strokeWidth="0.9" />
            <ellipse cx="17" cy="7" rx="5.2" ry="4" transform="rotate(24 17 7)" fill="#E6BC26" stroke="#2D2812" strokeWidth="0.9" />
            <ellipse cx="8" cy="12" rx="3.4" ry="2.8" transform="rotate(15 8 12)" fill="#D3A217" stroke="#2D2812" strokeWidth="0.8" />
            <ellipse cx="16" cy="12" rx="3.4" ry="2.8" transform="rotate(-15 16 12)" fill="#D3A217" stroke="#2D2812" strokeWidth="0.8" />
            <line x1="12" y1="4" x2="12" y2="14" stroke="#2D2812" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        ))}

      {/* Gentle falling petals */}
      {petals.map((p) => (
        <span
          key={`pw-petal-${kind}-${p.id}`}
          className="pw-petal absolute top-0 block"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.2)}px`,
            ["--pw-dx" as string]: p.dx,
            ["--pw-t" as string]: p.t,
            ["--pw-d" as string]: p.d,
            ["--pw-o" as string]: p.o,
          }}
        >
          <svg viewBox="0 0 18 22" className="h-full w-full drop-shadow-[0_1px_2px_rgba(30,45,30,0.16)]">
            <path d="M9 1C14 4 17 9 15 15C13 19 11 21 9 21C7 21 5 19 3 15C1 9 4 4 9 1Z" fill={p.color} />
          </svg>
        </span>
      ))}
    </div>
  );
}
