"use client";

import React, { useEffect, useState } from "react";
import SectionHeader from "./SectionHeader";
import inviteData from "../data/mughalInvite.json";

type Beat = "intro" | "screen1" | "screen2" | "embed";

export default function MughalWedding3D() {
  const [beat, setBeat] = useState<Beat>("screen1");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    setBeat("intro");
    const t1 = setTimeout(() => setBeat("screen1"), 3800);
    const t2 = setTimeout(() => setBeat("screen2"), 8500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [autoPlay]);

  const handleReplay = () => {
    setAutoPlay(false);
    setTimeout(() => setAutoPlay(true), 20);
  };

  return (
    <section className="w-full bg-[#1a1412] text-[#f7f1e7] border-b border-white/15">
      <SectionHeader
        number="03"
        title="MUGHAL ROYAL 3D INVITE"
        description="3-layer 3D parallax Mughal arch, sunset palace, seated couple & sequential wedding invite"
        dark
      />

      <div className="py-12 px-4 flex flex-col items-center justify-center relative">
        {/* Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2 z-30">
          {(
            [
              { id: "intro", label: "01 Push-In" },
              { id: "screen1", label: "02 Couple" },
              { id: "screen2", label: "03 Date & Venue" },
              { id: "embed", label: "Original Pin" },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setBeat(b.id);
              }}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                beat === b.id
                  ? "bg-[#d4af7a] text-[#1a1412] border-[#d4af7a]"
                  : "bg-black/40 text-[#f7f1e7]/80 border-white/20 hover:border-white/50"
              }`}
            >
              {b.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReplay}
            className="px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-[#f7f1e7] cursor-pointer"
          >
            Replay 13s ↺
          </button>
        </div>

        {beat === "embed" ? (
          <div className="w-full max-w-[600px] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.85)] border border-[#d4af7a]/30 bg-white">
            <iframe
              src="https://assets.pinterest.com/ext/embed.html?id=941111653407531531"
              height="1167"
              width="600"
              frameBorder="0"
              scrolling="no"
              className="w-full"
              title="Pinterest Wedding Invite"
            />
          </div>
        ) : (
        /* 9:16 3D Stage */
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
            setTilt({ x, y });
          }}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          style={{
            perspective: "1200px",
          }}
          className="relative w-full max-w-[400px] aspect-[9/16] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.85)] border border-[#d4af7a]/30 bg-[#1a1412]"
        >
          <div
            style={{
              transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${
                beat === "intro" ? 1.12 : 1
              })`,
              transformStyle: "preserve-3d",
              transition: "transform 1.2s cubic-bezier(0.22,1,0.36,1)",
            }}
            className="relative w-full h-full"
          >
            {/* LAYER 1: Sunset Sky, Distant Palace & Reflective Lake */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, #f5c7a9 0%, #e8a89a 38%, #c89cb2 62%, #4a3b47 78%, #261d24 100%)",
              }}
            >
              {/* Palace Silhouette */}
              <svg
                viewBox="0 0 400 180"
                className="absolute bottom-[28%] inset-x-0 w-full opacity-45"
              >
                <path
                  d="M0 180 L0 130 L40 130 L45 105 L55 130 L90 130 L105 90 Q120 65 135 90 L150 130 L185 130 L200 75 Q215 45 230 75 L245 130 L290 130 L305 95 Q320 75 335 95 L350 130 L400 130 L400 180 Z"
                  fill="#4a3425"
                />
              </svg>
              {/* Lake Shimmer */}
              <div
                className="absolute bottom-0 inset-x-0 h-[30%]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(245,199,169,0.28) 0%, rgba(30,22,26,0.92) 100%)",
                }}
              />
            </div>

            {/* LAYER 2: Invitation Typography inside Arch Sky Void */}
            <div className="absolute inset-x-10 top-[21%] bottom-[38%] flex flex-col items-center justify-center text-center text-[#4a3425] z-10 pointer-events-none">
              {/* Screen 1 */}
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                  beat === "screen1"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <span className="text-base text-[#7a583b] mb-1">
                  {inviteData.screen1.bismillah}
                </span>
                <p className="text-[8px] tracking-[0.2em] uppercase font-semibold">
                  {inviteData.screen1.intro}
                </p>
                <h3 className="mt-1.5 font-serif italic text-3xl text-[#5c3d28]">
                  {inviteData.screen1.ceremony}
                </h3>
                <p className="mt-1 text-[7px] tracking-[0.18em] uppercase">
                  {inviteData.screen1.daughterLabel}
                </p>
                <p className="mt-2 font-serif text-lg font-bold tracking-wider">
                  {inviteData.screen1.bride}
                </p>
                <p className="text-[7px] tracking-[0.14em] uppercase opacity-80">
                  {inviteData.screen1.brideParents}
                </p>
                <p className="mt-2 font-serif text-lg font-bold tracking-wider">
                  {inviteData.screen1.groom}
                </p>
                <p className="text-[7px] tracking-[0.14em] uppercase opacity-80">
                  {inviteData.screen1.groomParents}
                </p>
              </div>

              {/* Screen 2 */}
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                  beat === "screen2"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                }`}
              >
                <p className="text-[10px] tracking-[0.24em] uppercase font-semibold">
                  {inviteData.screen2.day}
                </p>
                <p className="text-xs font-serif mt-0.5">
                  {inviteData.screen2.year}
                </p>
                <p className="text-5xl font-serif font-bold leading-none my-1 text-[#5c3d28]">
                  {inviteData.screen2.date}
                </p>
                <p className="text-xs tracking-[0.22em] uppercase font-semibold">
                  {inviteData.screen2.month}
                </p>
                <p className="mt-2 text-sm font-serif font-semibold">
                  {inviteData.screen2.time}
                </p>
                <p className="mt-3 text-[8px] tracking-[0.2em] uppercase opacity-80">
                  {inviteData.screen2.venueLabel}
                </p>
                <p className="mt-0.5 text-[10px] font-serif font-bold tracking-wider">
                  {inviteData.screen2.venue}
                </p>
              </div>
            </div>

            {/* LAYER 3: Marble Terrace + Seated Bride & Groom */}
            <div className="absolute bottom-0 inset-x-0 h-[34%] z-10 pointer-events-none">
              <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#d9cbb8] to-[#efe6d8] border-t border-[#d4af7a]/40" />
              {/* Seated Couple Silhouette */}
              <svg
                viewBox="0 0 200 120"
                className="absolute bottom-8 left-1/2 -translate-x-1/2 w-44 h-28 drop-shadow-lg"
              >
                {/* Settee */}
                <rect x="45" y="78" width="110" height="14" rx="4" fill="#e6d6be" />
                {/* Groom */}
                <path d="M72 78 L75 42 Q85 32 95 42 L98 78 Z" fill="#d4b483" />
                <circle cx="85" cy="30" r="8" fill="#3a281d" />
                {/* Bride + Trailing Lehenga */}
                <path d="M100 78 L104 44 Q114 35 124 44 L145 96 L88 96 Z" fill="#e8cba0" />
                <circle cx="114" cy="32" r="8" fill="#2a1b14" />
              </svg>
            </div>

            {/* LAYER 4: Foreground Mughal Scalloped Arch, Pillars, Chandeliers & Florals */}
            <svg
              viewBox="0 0 400 711"
              className="absolute inset-0 w-full h-full z-20 pointer-events-none"
            >
              <defs>
                <linearGradient id="marble" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#dfd3c3" />
                  <stop offset="50%" stopColor="#f7f1e7" />
                  <stop offset="100%" stopColor="#cfc0ac" />
                </linearGradient>
              </defs>
              {/* Left & Right Marble Pillars */}
              <rect x="0" y="0" width="38" height="711" fill="url(#marble)" />
              <rect x="362" y="0" width="38" height="711" fill="url(#marble)" />
              {/* Top Scalloped Arch */}
              <path
                d="M0 0 L400 0 L400 140 Q350 90 300 115 Q250 75 200 55 Q150 75 100 115 Q50 90 0 140 Z"
                fill="url(#marble)"
              />
              {/* Hanging Chandelier */}
              <line x1="200" y1="0" x2="200" y2="55" stroke="#d4af7a" strokeWidth="2" />
              <polygon points="180,55 220,55 210,75 190,75" fill="#ffe6b3" opacity="0.85" />
              {/* Warm Hanging Lanterns */}
              {[95, 305].map((lx) => (
                <g key={lx}>
                  <line x1={lx} y1="90" x2={lx} y2="145" stroke="#d4af7a" strokeWidth="1.5" />
                  <rect x={lx - 7} y="145" width="14" height="22" rx="3" fill="#ffb347" />
                </g>
              ))}
              {/* Blush Floral Garlands */}
              {[35, 65, 335, 365].map((fx, i) => (
                <circle
                  key={i}
                  cx={fx}
                  cy={115 + (i % 2) * 18}
                  r="16"
                  fill="#e8b4bc"
                  opacity="0.9"
                />
              ))}
            </svg>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
