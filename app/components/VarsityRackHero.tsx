"use client";

import React, { useEffect, useState } from "react";
import SectionHeader from "./SectionHeader";
import rackData from "../data/varsityRack.json";

interface Colourway {
  id: string;
  label: string;
  body: string;
  sleeve: string;
  rib: string;
  patchText: string;
  tagBg: string;
  tagText: string;
  soldOut: string[];
}

interface Jacket {
  id: string;
  name: string;
  price: number;
  letter: string;
  backText: string;
  cropped: boolean;
  colours: Colourway[];
}

const JACKETS: Jacket[] = rackData.jackets;
const SIZES = rackData.sizes;
const STRING_LENGTHS = [30, 50, 40];

interface BagItem {
  jacketId: string;
  name: string;
  colourLabel: string;
  size: string;
  price: number;
}

function JacketSVG({
  jacket,
  colour,
  view,
}: {
  jacket: Jacket;
  colour: Colourway;
  view: "front" | "back" | "side";
}) {
  const height = jacket.cropped ? 235 : 270;
  const uid = `${jacket.id}-${colour.id}-${view}`;

  if (view === "side") {
    return (
      <svg
        viewBox="0 0 80 300"
        className="w-full h-full drop-shadow-[0_38px_26px_rgba(0,0,0,0.65)] drop-shadow-[0_4px_6px_rgba(0,0,0,0.4)]"
      >
        <defs>
          <linearGradient id={`side-body-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={colour.body} stopOpacity="0.85" />
            <stop offset="45%" stopColor={colour.body} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id={`side-slv-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="35%" stopColor={colour.sleeve} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path
          d="M40 2 C46 2 46 14 40 16 L40 26"
          fill="none"
          stroke="#d8dde2"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect x="37" y="25" width="6" height="16" rx="2" fill="#4b2c17" />
        <path
          d={`M28 40 L52 40 L58 ${height} L22 ${height} Z`}
          fill={`url(#side-body-${uid})`}
        />
        <rect
          x="26"
          y="42"
          width="28"
          height={height - 56}
          rx="10"
          fill={`url(#side-slv-${uid})`}
        />
        <rect x="22" y={height - 14} width="36" height="14" rx="2" fill={colour.rib} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 300"
      className="w-full h-full drop-shadow-[0_38px_26px_rgba(0,0,0,0.65)] drop-shadow-[0_4px_6px_rgba(0,0,0,0.4)]"
    >
      <defs>
        {/* 3D Torso Cylindrical Shading */}
        <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
          <stop offset="18%" stopColor={colour.body} />
          <stop offset="48%" stopColor={colour.body} />
          <stop offset="82%" stopColor={colour.body} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>
        {/* Specular Chest Sheen */}
        <radialGradient id={`sheen-${uid}`} cx="45%" cy="32%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </radialGradient>
        {/* 3D Sleeve Shading */}
        <linearGradient id={`slv-l-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.35" />
          <stop offset="40%" stopColor={colour.sleeve} />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`slv-r-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.4" />
          <stop offset="30%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="60%" stopColor={colour.sleeve} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
        </linearGradient>
        {/* Walnut Hanger */}
        <linearGradient id={`wood-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6e4223" />
          <stop offset="50%" stopColor="#4b2c17" />
          <stop offset="100%" stopColor="#2a160a" />
        </linearGradient>
      </defs>

      {/* Chrome Hook */}
      <path
        d="M110 2 C119 2 119 16 110 19 L110 28"
        fill="none"
        stroke="#e2e6eb"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* 3D Wooden Hanger */}
      <path
        d="M68 48 L110 28 L152 48"
        fill="none"
        stroke={`url(#wood-${uid})`}
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Left & Right 3D Sleeves */}
      <path
        d={`M54 52 C34 72 20 118 28 ${height - 10} L48 ${height - 10} C46 150 52 135 58 130 Z`}
        fill={colour.sleeve}
      />
      <path
        d={`M54 52 C34 72 20 118 28 ${height - 10} L48 ${height - 10} C46 150 52 135 58 130 Z`}
        fill={`url(#slv-l-${uid})`}
      />
      <path
        d={`M166 52 C186 72 200 118 192 ${height - 10} L172 ${height - 10} C174 150 168 135 162 130 Z`}
        fill={colour.sleeve}
      />
      <path
        d={`M166 52 C186 72 200 118 192 ${height - 10} L172 ${height - 10} C174 150 168 135 162 130 Z`}
        fill={`url(#slv-r-${uid})`}
      />

      {/* Sleeve Creases */}
      <path d="M32 130 Q40 135 46 128" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="1.5" />
      <path d="M30 165 Q39 170 47 163" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
      <path d="M188 130 Q180 135 174 128" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="1.5" />
      <path d="M190 165 Q181 170 173 163" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />

      {/* Cuffs */}
      <rect x="26" y={height - 22} width="24" height="13" rx="2" fill={colour.rib} />
      <line x1="26" y1={height - 15.5} x2="50" y2={height - 15.5} stroke={colour.body} strokeWidth="2" />
      <rect x="170" y={height - 22} width="24" height="13" rx="2" fill={colour.rib} />
      <line x1="170" y1={height - 15.5} x2="194" y2={height - 15.5} stroke={colour.body} strokeWidth="2" />

      {/* 3D Torso Body */}
      <path
        d={`M54 50 Q110 44 166 50 L162 ${height} Q110 ${height + 4} 58 ${height} Z`}
        fill={colour.body}
      />
      <path
        d={`M54 50 Q110 44 166 50 L162 ${height} Q110 ${height + 4} 58 ${height} Z`}
        fill={`url(#body-${uid})`}
      />
      <path
        d={`M54 50 Q110 44 166 50 L162 ${height} Q110 ${height + 4} 58 ${height} Z`}
        fill={`url(#sheen-${uid})`}
      />

      {/* Rib-Knit Collar */}
      <path
        d="M82 47 Q110 66 138 47"
        fill="none"
        stroke={colour.rib}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M84 47 Q110 64 136 47"
        fill="none"
        stroke={colour.body}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Rib-Knit Waistband */}
      <rect x="58" y={height - 16} width="104" height="16" rx="2" fill={colour.rib} />
      <line x1="58" y1={height - 8} x2="162" y2={height - 8} stroke={colour.body} strokeWidth="2.5" />

      {view === "front" ? (
        <>
          {/* Center Placket & 3D Snaps */}
          <line x1="110" y1="56" x2="110" y2={height - 16} stroke="rgba(0,0,0,0.35)" strokeWidth="2" />
          {[76, 106, 136, 166, 196].map((y) => (
            <g key={y}>
              <circle cx="110" cy={y} r="3.5" fill={colour.rib} stroke="rgba(0,0,0,0.4)" strokeWidth="0.8" />
              <circle cx="109" cy={y - 1} r="1" fill="#ffffff" opacity="0.6" />
            </g>
          ))}
          {/* Welt Pockets */}
          <line x1="70" y1={height - 75} x2="82" y2={height - 42} stroke="rgba(0,0,0,0.45)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="150" y1={height - 75} x2="138" y2={height - 42} stroke="rgba(0,0,0,0.45)" strokeWidth="3.5" strokeLinecap="round" />
          {/* 3D Chenille Chest Patch */}
          <text
            x="137"
            y="113"
            textAnchor="middle"
            fill="rgba(0,0,0,0.45)"
            fontSize={jacket.letter.length > 2 ? "14" : "31"}
            fontWeight="900"
            fontFamily="Georgia, serif"
          >
            {jacket.letter}
          </text>
          <text
            x="136"
            y="112"
            textAnchor="middle"
            fill={colour.patchText}
            fontSize={jacket.letter.length > 2 ? "14" : "31"}
            fontWeight="900"
            fontFamily="Georgia, serif"
          >
            {jacket.letter}
          </text>
        </>
      ) : (
        <text
          x="110"
          y="120"
          textAnchor="middle"
          fill={colour.patchText}
          fontSize={jacket.backText.length > 8 ? "14" : "24"}
          fontWeight="900"
          letterSpacing="2"
          fontFamily="Georgia, serif"
        >
          {jacket.backText}
        </text>
      )}
    </svg>
  );
}

export default function VarsityRackHero() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [colourMap, setColourMap] = useState<Record<string, number>>(() =>
    Object.fromEntries(JACKETS.map((j) => [j.id, 0]))
  );
  const [view, setView] = useState<"front" | "back">("front");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [shoving, setShoving] = useState(false);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [addedMsg, setAddedMsg] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);

  // Load bag from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ltrmn_bag");
      if (saved) setBag(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  // Save bag to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("ltrmn_bag", JSON.stringify(bag));
    } catch {
      // ignore storage errors
    }
  }, [bag]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (bagOpen) setBagOpen(false);
        else if (selectedIdx !== null) setSelectedIdx(null);
      } else if (selectedIdx !== null && !bagOpen) {
        if (e.key === "ArrowLeft") {
          setSelectedIdx((selectedIdx - 1 + JACKETS.length) % JACKETS.length);
          setView("front");
          setSelectedSize(null);
        } else if (e.key === "ArrowRight") {
          setSelectedIdx((selectedIdx + 1) % JACKETS.length);
          setView("front");
          setSelectedSize(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, bagOpen]);

  const activeJacket = selectedIdx !== null ? JACKETS[selectedIdx] : null;
  const activeColour = activeJacket
    ? activeJacket.colours[colourMap[activeJacket.id] ?? 0]
    : null;

  const openJacket = (idx: number) => {
    setSelectedIdx(idx);
    setView("front");
    setSelectedSize(null);
    setSizeError(false);
  };

  const handleColourChange = (cIdx: number) => {
    if (!activeJacket || shoving) return;
    setShoving(true);
    setTimeout(() => {
      setColourMap((prev) => ({ ...prev, [activeJacket.id]: cIdx }));
    }, 40);
    setTimeout(() => setShoving(false), 750);
  };

  const handleAddToBag = () => {
    if (!activeJacket || !activeColour) return;
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 1200);
      return;
    }
    setBag((prev) => [
      ...prev,
      {
        jacketId: activeJacket.id,
        name: activeJacket.name,
        colourLabel: activeColour.label,
        size: selectedSize,
        price: activeJacket.price,
      },
    ]);
    setAddedMsg(`Added — ${activeColour.label}, ${selectedSize}`);
    setTimeout(() => setAddedMsg(null), 1600);
  };

  const subtotal = bag.reduce((sum, item) => sum + item.price, 0);

  return (
    <section className="w-full bg-[#141312] text-[#f6f1e8] border-b border-white/15">
      <SectionHeader
        number="01"
        title="LTRMN VARSITY RACK"
        description="Interactive dark showroom with chrome rail, spotlighting, hang-tag colour swaps & bag drawer"
        dark
      />

      <div className="relative min-h-[780px] w-full overflow-hidden flex flex-col justify-between select-none bg-[#141312]">
        {/* Whitewashed Brick Wall + Spotlight + Warm Key Light */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 48% 65% at ${
                selectedIdx !== null
                  ? "50% 42%"
                  : hoveredIdx !== null
                  ? `${16 + hoveredIdx * 11}% 42%`
                  : "50% 42%"
              }, rgba(255,206,140,0.22), rgba(9,8,8,0.92) 75%),
              repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 22px, rgba(0,0,0,0.25) 22px, rgba(0,0,0,0.25) 24px),
              repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 56px, rgba(0,0,0,0.2) 56px, rgba(0,0,0,0.2) 58px)
            `,
            transition: "all 0.9s cubic-bezier(0.65,0,0.25,1)",
          }}
        />

        {/* Top Showroom Bar (64px) */}
        <div className="relative z-20 flex items-center justify-between px-6 lg:px-10 h-16">
          <span
            className={`text-[13px] font-bold uppercase tracking-[0.2em] text-[#f6f1e8]/85 transition-opacity duration-300 ${
              selectedIdx !== null ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            {rackData.title}
          </span>

          {/* Chenille LTRMN Logo */}
          <div
            className={`px-4 py-1.5 rounded-xl bg-[#b3141f] border-b-4 border-[#7a0c14] shadow-lg transition-opacity duration-300 ${
              selectedIdx !== null ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <span className="font-black text-[22px] leading-none tracking-widest text-[#f3e9d2] border-[1.5px] border-dashed border-[#f3e9d2]/80 px-2.5 py-0.5 rounded-lg inline-block">
              {rackData.brand}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {selectedIdx !== null && (
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                className="px-4 py-1.5 rounded-full bg-[rgba(10,10,12,0.35)] backdrop-blur border border-[#f6f1e8]/45 text-xs font-bold uppercase tracking-wider hover:bg-[#f6f1e8] hover:text-black transition-colors cursor-pointer"
              >
                Close ✕
              </button>
            )}
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="px-4 py-1.5 rounded-full bg-[rgba(10,10,12,0.35)] backdrop-blur border border-[#f6f1e8]/45 text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-[#f6f1e8] hover:text-black transition-colors cursor-pointer"
            >
              <span>Bag</span>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#f6f1e8] text-black text-[10px] font-black">
                {bag.length}
              </span>
            </button>
          </div>
        </div>

        {/* RACK MODE */}
        {selectedIdx === null ? (
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">
            <div className="relative w-full max-w-5xl flex flex-col items-center">
              {/* Chrome Rail */}
              <div className="w-full h-2.5 rounded-full bg-gradient-to-b from-white via-[#c4c8cd] to-[#8b9097] shadow-md z-20 relative">
                <div className="absolute -left-1 -top-1.5 w-3 h-[22px] rounded bg-[#d8dbdf]" />
                <div className="absolute -right-1 -top-1.5 w-3 h-[22px] rounded bg-[#d8dbdf]" />
              </div>

              {/* 7 Jackets */}
              <div className="flex items-start justify-center gap-2 sm:gap-5 -mt-1 pt-1 w-full">
                {JACKETS.map((jacket, idx) => {
                  const isHovered = hoveredIdx === idx;
                  const colour = jacket.colours[colourMap[jacket.id] ?? 0];
                  return (
                    <button
                      key={jacket.id}
                      type="button"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onFocus={() => setHoveredIdx(idx)}
                      onBlur={() => setHoveredIdx(null)}
                      onClick={() => openJacket(idx)}
                      className={`group relative transition-all duration-500 cursor-pointer flex flex-col items-center ${
                        isHovered
                          ? "w-36 sm:w-48 z-20 scale-105 brightness-110"
                          : hoveredIdx !== null
                          ? "w-14 sm:w-20 opacity-75 brightness-[0.62]"
                          : "w-16 sm:w-24 brightness-95"
                      }`}
                    >
                      <div className="w-full h-56 sm:h-72">
                        <JacketSVG
                          jacket={jacket}
                          colour={colour}
                          view={isHovered ? "front" : "side"}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#f6f1e8]/90 drop-shadow">
                {hoveredIdx !== null
                  ? `${JACKETS[hoveredIdx].name} — ${
                      JACKETS[hoveredIdx].colours[colourMap[JACKETS[hoveredIdx].id] ?? 0].label
                    }  $${JACKETS[hoveredIdx].price}`
                  : "Hover a jacket to turn it · click to try it on"}
              </p>
              <button
                type="button"
                onClick={() => openJacket(0)}
                className="mt-4 px-6 py-2 rounded-full bg-[rgba(10,10,12,0.35)] backdrop-blur border border-[#f6f1e8]/45 text-xs font-bold uppercase tracking-widest hover:bg-[#f6f1e8] hover:text-black transition-colors cursor-pointer"
              >
                Browse the rack
              </button>
            </div>
          </div>
        ) : (
          /* DETAIL MODE */
          activeJacket &&
          activeColour && (
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-4">
              <div className="relative flex items-center justify-center w-full max-w-5xl">
                {/* Blurred Left Neighbour */}
                <div className="hidden md:block w-24 h-64 opacity-75 blur-[11px] brightness-[0.42] scale-95 mr-4 pointer-events-none">
                  <JacketSVG
                    jacket={JACKETS[(selectedIdx - 1 + JACKETS.length) % JACKETS.length]}
                    colour={
                      JACKETS[(selectedIdx - 1 + JACKETS.length) % JACKETS.length].colours[0]
                    }
                    view="side"
                  />
                </div>

                {/* Left Arrow (48px) */}
                <button
                  type="button"
                  onClick={() =>
                    openJacket((selectedIdx - 1 + JACKETS.length) % JACKETS.length)
                  }
                  aria-label="Previous jacket"
                  className="w-12 h-12 rounded-full bg-[rgba(10,10,12,0.35)] backdrop-blur border border-[#f6f1e8]/45 flex items-center justify-center text-lg hover:bg-[#f6f1e8] hover:text-black transition-colors cursor-pointer mr-3 sm:mr-8"
                >
                  ←
                </button>

                {/* Center Jacket */}
                <div
                  style={{ transformOrigin: "50% 0%" }}
                  className={`w-56 sm:w-72 h-72 sm:h-88 transition-all duration-500 ${
                    shoving
                      ? "-translate-x-5 rotate-[9.5deg] -skew-x-3 blur-[1px] brightness-125"
                      : "translate-x-0 rotate-0 skew-x-0"
                  }`}
                >
                  <JacketSVG jacket={activeJacket} colour={activeColour} view={view} />
                </div>

                {/* Hang Tags */}
                <div className="ml-3 sm:ml-6 flex gap-2.5 items-start">
                  {activeJacket.colours.map((c, cIdx) => {
                    const isActive = (colourMap[activeJacket.id] ?? 0) === cIdx;
                    const strLen = STRING_LENGTHS[cIdx % STRING_LENGTHS.length];
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleColourChange(cIdx)}
                        className="flex flex-col items-center group cursor-pointer"
                      >
                        <div
                          style={{ height: `${strLen}px` }}
                          className="w-[1.5px] bg-[#f6f1e8]/65"
                        />
                        <div
                          style={{
                            backgroundColor: c.tagBg,
                            color: c.tagText,
                            clipPath:
                              "polygon(24% 0,76% 0,100% 12%,100% 100%,0 100%,0 12%)",
                          }}
                          className="w-9 min-h-[96px] px-1 py-2.5 flex flex-col items-center justify-between shadow-xl group-hover:-rotate-6 transition-transform"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#141312]/65" />
                          <span
                            className="text-[13px] font-extrabold uppercase tracking-wider"
                            style={{ writingMode: "vertical-rl" }}
                          >
                            {c.label.split(" ")[0]}
                          </span>
                        </div>
                        {isActive && <div className="mt-1.5 w-6 h-0.5 bg-[#f6f1e8]" />}
                      </button>
                    );
                  })}
                </div>

                {/* Right Arrow (48px) */}
                <button
                  type="button"
                  onClick={() => openJacket((selectedIdx + 1) % JACKETS.length)}
                  aria-label="Next jacket"
                  className="w-12 h-12 rounded-full bg-[rgba(10,10,12,0.35)] backdrop-blur border border-[#f6f1e8]/45 flex items-center justify-center text-lg hover:bg-[#f6f1e8] hover:text-black transition-colors cursor-pointer ml-3 sm:ml-8"
                >
                  →
                </button>

                {/* Blurred Right Neighbour */}
                <div className="hidden md:block w-24 h-64 opacity-75 blur-[11px] brightness-[0.42] scale-95 ml-4 pointer-events-none">
                  <JacketSVG
                    jacket={JACKETS[(selectedIdx + 1) % JACKETS.length]}
                    colour={JACKETS[(selectedIdx + 1) % JACKETS.length].colours[0]}
                    view="side"
                  />
                </div>
              </div>

              {/* Info & Controls */}
              <div className="mt-3 flex flex-col items-center text-center">
                <h2 className="text-[clamp(22px,2.6vw,32px)] font-black uppercase tracking-wider">
                  {activeJacket.name}
                </h2>
                <p className="mt-1 text-sm font-bold text-[#f6f1e8]/90">
                  ${activeJacket.price}{" "}
                  <span className="font-normal text-[#f6f1e8]/65">
                    {activeColour.label}
                  </span>
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  <div className="inline-flex rounded-full bg-[rgba(10,10,12,0.35)] border border-[#f6f1e8]/30 p-0.5">
                    {(["front", "back"] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setView(v)}
                        className={`px-3.5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                          view === v ? "bg-[#f6f1e8] text-black" : "text-[#f6f1e8]/80"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>

                  <div className={`flex gap-1.5 ${sizeError ? "animate-bounce" : ""}`}>
                    {SIZES.map((sz) => {
                      const isSoldOut = activeColour.soldOut.includes(sz);
                      const isPicked = selectedSize === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => {
                            setSelectedSize(sz);
                            setSizeError(false);
                          }}
                          className={`w-[46px] h-[42px] rounded text-xs font-bold uppercase border transition-colors ${
                            isSoldOut
                              ? "border-dashed border-white/20 text-white/30 line-through cursor-not-allowed"
                              : isPicked
                              ? "bg-[#f6f1e8] text-black border-[#f6f1e8] cursor-pointer"
                              : "bg-[rgba(10,10,12,0.35)] text-[#f6f1e8] border-white/30 hover:border-white cursor-pointer"
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="mt-4 px-8 h-12 rounded-full bg-[#b3141f] hover:bg-[#961019] text-[#f6f1e8] text-xs font-black uppercase tracking-[0.18em] shadow-lg transition-colors cursor-pointer"
                >
                  {addedMsg ?? `ADD TO BAG — $${activeJacket.price}`}
                </button>
                {sizeError && (
                  <p className="mt-1.5 text-xs text-red-400 font-semibold">
                    Pick a size first
                  </p>
                )}
              </div>
            </div>
          )
        )}

        {/* Bottom-left disclaimer + Bottom Ticker (40px) */}
        <div className="relative z-20">
          <p className="px-6 pb-1.5 text-[11px] text-[#f6f1e8]/55">
            Demo storefront · products, prices and stock are sample content.
          </p>
          <div className="h-10 bg-[#b3141f] text-[#f3e9d2] flex items-center overflow-hidden">
            <div className="animate-marquee text-[15px] font-black italic uppercase tracking-widest whitespace-nowrap">
              <span className="mx-6 flex-none">{rackData.ticker}</span>
              <span className="mx-6 flex-none">{rackData.ticker}</span>
            </div>
          </div>
        </div>

        {/* Bag Drawer (400px) */}
        {bagOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
            <div className="w-full max-w-[400px] bg-[#f6f1e8] text-black h-full p-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between border-b border-black/15 pb-4">
                  <h3 className="text-sm font-black uppercase tracking-widest">
                    Your Bag ({bag.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setBagOpen(false)}
                    className="text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Close ✕
                  </button>
                </div>

                <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto">
                  {bag.length === 0 ? (
                    <p className="text-xs text-gray-500 py-8 text-center">
                      Your bag is empty.
                    </p>
                  ) : (
                    bag.map((item, i) => (
                      <div
                        key={`${item.jacketId}-${i}`}
                        className="flex items-center justify-between border-b border-black/10 pb-3 text-xs"
                      >
                        <div>
                          <p className="font-black uppercase">{item.name}</p>
                          <p className="text-gray-600">
                            {item.colourLabel} · {item.size}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold">${item.price}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setBag((prev) => prev.filter((_, idx) => idx !== i))
                            }
                            className="text-gray-500 hover:text-black cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="border-t border-black/15 pt-4">
                <div className="flex items-center justify-between text-sm font-black uppercase mb-4">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    alert("Checkout isn't connected in this demo store.")
                  }
                  className="w-full py-3 rounded-full bg-black text-white text-xs font-black uppercase tracking-widest cursor-pointer"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
