"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import mpData from "../data/marblePalaceCoded.json";

type SceneStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

const STARS = Array.from({ length: 24 }, (_, i) => ({
  left: `${6 + ((i * 43 + 11) % 88)}%`,
  top: `${4 + ((i * 29 + 7) % 44)}%`,
  size: `${2 + (i % 3)}px`,
  delay: `${((i * 0.31) % 2.6).toFixed(2)}s`,
  duration: `${(2.1 + ((i * 0.39) % 1.8)).toFixed(2)}s`,
}));

const SCENE_DURATION_MS: Record<SceneStep, number> = {
  1: 2200,
  2: 6500,
  3: 6500,
  4: 6500,
  5: 6500,
  6: 6500,
  7: 6500,
  8: 0,
};

function HKMonogram({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 120" className={className} aria-hidden="true">
      {/* Calligraphic Emerald-Teal 'h' + Devanagari 'क' */}
      <text
        x="42"
        y="84"
        textAnchor="middle"
        fill="#0e6b63"
        style={{ fontFamily: "Georgia, serif", fontSize: "74px", fontStyle: "italic", fontWeight: 700 }}
      >
        h
      </text>
      <text
        x="86"
        y="86"
        textAnchor="middle"
        fill="#0e6b63"
        style={{ fontFamily: "Georgia, serif", fontSize: "66px", fontWeight: 700 }}
      >
        क
      </text>
      {/* Delicate Pink & Blue Blossoms */}
      <circle cx="26" cy="40" r="5" fill="#e9799d" />
      <circle cx="34" cy="34" r="3.5" fill="#9bc9e2" />
      <circle cx="102" cy="46" r="4.5" fill="#e9799d" />
      {/* Embracing Couple Silhouette inside the lower loop */}
      <circle cx="70" cy="72" r="4.2" fill="#1b3554" />
      <path d="M64 78 Q70 75 76 78 L77 94 L63 94 Z" fill="#1b3554" />
      <circle cx="78" cy="74" r="3.8" fill="#5e232c" />
      <path d="M73 79 Q78 77 83 79 L87 95 L72 95 Z" fill="#b82c42" />
    </svg>
  );
}

function MarbleFountain({ className = "w-32 h-32" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" className={className} aria-hidden="true">
      {/* Pool Basin */}
      <ellipse cx="90" cy="156" rx="68" ry="15" fill="#d9e8ef" stroke="#c3cbd1" strokeWidth="3" />
      {/* Lower Tier */}
      <rect x="81" y="106" width="18" height="46" fill="#edf0f2" stroke="#cfd5da" strokeWidth="1.5" />
      <ellipse cx="90" cy="106" rx="40" ry="10" fill="#f7f9fa" stroke="#c6cdd3" strokeWidth="2" />
      {/* Upper Tier */}
      <rect x="84" y="72" width="12" height="34" fill="#edf0f2" stroke="#cfd5da" strokeWidth="1.5" />
      <ellipse cx="90" cy="72" rx="22" ry="6.5" fill="#f7f9fa" stroke="#c6cdd3" strokeWidth="2" />
      {/* Cascading Water Plume */}
      <path
        d="M90 66 Q72 48 64 70 M90 66 Q108 48 116 70 M64 106 Q54 128 52 152 M116 106 Q126 128 128 152"
        stroke="#bfe0ee"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CarvedDoorLeaf({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className="w-full h-full relative border border-[#c5ccd2] bg-gradient-to-b from-[#f8f9fa] via-[#eceff2] to-[#dfe4e8] shadow-[inset_0_0_20px_rgba(110,120,130,0.2)]"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <svg viewBox="0 0 120 320" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
        {/* Top Scalloped Floral Arch Panel */}
        <rect x="10" y="12" width="100" height="84" fill="none" stroke="#c4cbd1" strokeWidth="2" />
        <path
          d="M22 92 L22 46 Q42 26 60 18 Q78 26 98 46 L98 92 Z"
          fill="#e7ebee"
          stroke="#b8c0c7"
          strokeWidth="1.6"
        />
        {/* Four Lower Geometric Star-Lattice Panels */}
        {[108, 158, 208, 258].map((py) => (
          <g key={py}>
            <rect x="12" y={py} width="44" height="42" fill="#f5f7f8" stroke="#c1c8ce" strokeWidth="1.4" />
            <rect x="64" y={py} width="44" height="42" fill="#f5f7f8" stroke="#c1c8ce" strokeWidth="1.4" />
            <polygon points={`34,${py + 6} 48,${py + 21} 34,${py + 36} 20,${py + 21}`} fill="none" stroke="#c5ccd2" strokeWidth="1.2" />
            <polygon points={`86,${py + 6} 100,${py + 21} 86,${py + 36} 72,${py + 21}`} fill="none" stroke="#c5ccd2" strokeWidth="1.2" />
          </g>
        ))}
        {/* Carved Handle Ring */}
        <circle cx="104" cy="168" r="5" fill="#b7bfc6" stroke="#8f98a0" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function DeckledEventCard({
  scriptTitle,
  event,
  date,
  time,
  venue,
  dressCode,
  accentColor,
  foilColor = "#c8a355",
  floralAccent = "#e06086",
}: {
  scriptTitle: string;
  event: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
  accentColor: string;
  foilColor?: string;
  floralAccent?: string;
}) {
  return (
    <motion.div
      initial={{ y: "88%", opacity: 0.2 }}
      animate={{ y: "0%", opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="absolute bottom-0 inset-x-0 z-20 h-[50%]"
    >
      {/* Deckled / Torn Paper Edge with Burnished Gold Foil Trim */}
      <svg
        viewBox="0 0 460 36"
        preserveAspectRatio="none"
        className="w-full h-7 -mb-1 block"
        aria-hidden="true"
      >
        <path
          d="M0 18 Q28 4 58 16 T116 14 T174 18 T232 10 T290 18 T348 12 T406 17 T460 12 L460 36 L0 36 Z"
          fill="#fbfaf7"
        />
        <path
          d="M0 18 Q28 4 58 16 T116 14 T174 18 T232 10 T290 18 T348 12 T406 17 T460 12"
          fill="none"
          stroke={foilColor}
          strokeWidth="3.5"
        />
      </svg>

      {/* Scene-Matched Tiny Floral Garland Clusters along the Seam */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-2 inset-x-6 flex justify-between">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-3.5 h-3.5 rounded-full shadow-sm"
            style={{ backgroundColor: i % 2 === 0 ? floralAccent : foilColor }}
          />
        ))}
      </div>

      {/* Textured White Paper Card Body */}
      <div
        className="h-[calc(100%-1.5rem)] w-full px-6 pt-3 pb-12 flex flex-col items-center justify-center text-center"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, #ffffff 0%, #f7f4ee 68%, #ede8df 100%)",
        }}
      >
        <h3
          className="font-great-vibes text-[36px] leading-[1.02]"
          style={{ color: accentColor }}
        >
          {scriptTitle}
        </h3>
        <p
          className="mt-1 font-cinzel text-xs tracking-[0.2em] uppercase font-semibold"
          style={{ color: accentColor }}
        >
          {event}
        </p>
        <span aria-hidden="true" className="my-1 text-base leading-none" style={{ color: accentColor }}>
          ✻
        </span>
        <p className="font-cinzel text-[11px] tracking-[0.16em] text-[#463b36] font-semibold">
          {date}
        </p>
        <p className="mt-0.5 font-cinzel text-[11px] tracking-[0.16em] text-[#463b36] font-semibold">
          {time}
        </p>
        <p className="mt-1 font-cinzel text-[11px] tracking-[0.16em] text-[#594b45]">
          {venue}
        </p>
        <p className="mt-1.5 font-cinzel text-[10px] tracking-[0.14em] font-semibold" style={{ color: accentColor }}>
          {dressCode}
        </p>
      </div>
    </motion.div>
  );
}

export default function MarblePalace3DGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [inView, setInView] = useState(true);
  const [triggered, setTriggered] = useState(false);
  const [opened, setOpened] = useState(false);
  const [scene, setScene] = useState<SceneStep>(1);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);

  const stars = useMemo(() => STARS, []);

  // Pause CSS animations when scrolled out of viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  // Auto-advance Scenes 2 -> 8 once marble doors open
  useEffect(() => {
    if (!opened || paused || scene === 1 || scene === 8) return;
    const delay = SCENE_DURATION_MS[scene];
    const t = setTimeout(() => {
      setScene((s) => (s < 8 ? ((s + 1) as SceneStep) : s));
    }, delay);
    return () => clearTimeout(t);
  }, [opened, paused, scene]);

  const handleOpen = () => {
    if (triggered || opened) return;
    clearTimers();
    setTriggered(true);
    setPaused(false);
    timersRef.current.push(
      setTimeout(() => {
        setOpened(true);
        setScene(2);
      }, SCENE_DURATION_MS[1])
    );
  };

  const handleReplay = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.currentTarget.blur();
    clearTimers();
    setOpened(false);
    setTriggered(false);
    setPaused(false);
    setScene(1);
    setCycle((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#eef0f2] text-[#2e383b] border-b border-[#b0b8be]/40 ${
        !inView ? "mpg-paused" : ""
      }`}
    >
      <SectionHeader
        number="09"
        title="MARBLE PALACE GATEWAY — PURE 3D CODE"
        description=""
      />

      {/* Centered Portrait 3D Stage (Zero <video>, 100% Pure Code Mughal Marble Palace & Deckled Cards) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-gradient-to-b from-[#f0f2f4] via-[#e6eaee] to-[#dce1e6]">
        <div
          className="relative w-full max-w-[460px] h-[85vh] min-h-[650px] sm:rounded-2xl overflow-hidden isolate bg-[#e6eaee] shadow-[0_26px_64px_-20px_rgba(32,48,54,0.35)] border border-[#b5bec4]/45"
          style={{ perspective: 1400, transformStyle: "preserve-3d" }}
        >
          <AnimatePresence mode="wait">
            {/* SCENE 1: ALABASTER CARVED MUGHAL MARBLE DOORS -> FOUNTAIN REVEAL */}
            {scene === 1 && (
              <motion.div
                key={`mpg-gate-${cycle}`}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.55 } }}
                className="absolute inset-0 overflow-hidden bg-[#edf0f3]"
                style={{ perspective: 1400, transformStyle: "preserve-3d" }}
              >
                {/* 3D Camera Push Through Open Marble Threshold */}
                <motion.div
                  className="absolute inset-0 will-change-transform"
                  style={{
                    transformOrigin: "50% 56%",
                    perspective: 1400,
                    transformStyle: "preserve-3d",
                  }}
                  initial={{ scale: 1, opacity: 1 }}
                  animate={
                    triggered
                      ? { scale: [1, 1.08, 2.35], opacity: [1, 1, 0] }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{
                    duration: triggered ? 2.25 : 0.4,
                    times: triggered ? [0, 0.42, 1] : undefined,
                    ease: [0.42, 0, 0.2, 1],
                  }}
                >
                  {/* Carved White Mughal Vaulted Archway & Flanking Jharokha Walls */}
                  <svg
                    viewBox="0 0 720 1280"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="mpgSky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d2e8f5" />
                        <stop offset="65%" stopColor="#eef6fb" />
                        <stop offset="100%" stopColor="#81a35c" />
                      </linearGradient>
                    </defs>
                    {/* Inner Blue Scalloped Niche Behind Doors */}
                    <rect x="145" y="295" width="430" height="720" fill="url(#mpgSky)" />
                    {/* Ribbed Vault Ceiling & Chevron Tympanum */}
                    <rect x="0" y="0" width="720" height="310" fill="#e9ecef" />
                    <path d="M0 0 L360 220 L720 0 Z" fill="#dfe4e8" stroke="#c4cbd1" strokeWidth="2" />
                    {/* Miniature Central Jharokha Window */}
                    <rect x="318" y="68" width="84" height="122" fill="#f7f9fa" stroke="#b9c2c8" strokeWidth="3" />
                    <path d="M332 178 L332 115 Q360 92 388 115 L388 178 Z" fill="#cfd6dc" />
                    {/* Outer Marble Pilasters */}
                    <rect x="0" y="275" width="150" height="1005" fill="#f2f4f6" stroke="#cbd2d7" strokeWidth="2" />
                    <rect x="570" y="275" width="150" height="1005" fill="#f2f4f6" stroke="#cbd2d7" strokeWidth="2" />
                    <rect x="135" y="275" width="450" height="32" fill="#f7f8fa" stroke="#c3cad0" strokeWidth="2" />
                    {/* Courtyard Stone Floor & Rose Bushes */}
                    <rect x="0" y="1015" width="720" height="265" fill="#d9dee2" />
                    {[62, 128, 592, 658].map((rx, idx) => (
                      <g key={rx}>
                        <circle cx={rx} cy={1045 + (idx % 2) * 18} r="28" fill="#5e8242" />
                        <circle cx={rx - 8} cy={1038} r="7" fill="#e87a9c" />
                        <circle cx={rx + 10} cy={1048} r="6" fill="#f7b6ca" />
                      </g>
                    ))}
                    {/* Lush Upper Left/Right Foliage Framing */}
                    <circle cx="38" cy="180" r="88" fill="#4f7438" opacity="0.92" />
                    <circle cx="78" cy="280" r="64" fill="#638946" opacity="0.92" />
                    <circle cx="682" cy="180" r="88" fill="#4f7438" opacity="0.92" />
                    <circle cx="642" cy="280" r="64" fill="#638946" opacity="0.92" />
                  </svg>

                  {/* 3-Tiered White Marble Fountain Visible Inside Scalloped Niche Behind the Doors */}
                  <div className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 w-[38%] z-[1]">
                    <MarbleFountain className="w-full h-auto" />
                  </div>

                  {/* 3D Carved White Mughal Double Doors */}
                  <div
                    className="pointer-events-none absolute z-[3]"
                    style={{
                      left: "20.8%",
                      top: "24%",
                      width: "58.4%",
                      height: "55.2%",
                      perspective: 1100,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <motion.div
                      className="absolute left-0 top-0 w-1/2 h-full will-change-transform"
                      style={{ transformOrigin: "left center", backfaceVisibility: "hidden" }}
                      initial={{ rotateY: 0 }}
                      animate={triggered ? { rotateY: 86 } : { rotateY: 0 }}
                      transition={{
                        delay: triggered ? 0.25 : 0,
                        duration: triggered ? 1.4 : 0,
                        ease: [0.55, 0.05, 0.22, 1],
                      }}
                    >
                      <CarvedDoorLeaf />
                    </motion.div>

                    <motion.div
                      className="absolute right-0 top-0 w-1/2 h-full will-change-transform"
                      style={{ transformOrigin: "right center", backfaceVisibility: "hidden" }}
                      initial={{ rotateY: 0 }}
                      animate={triggered ? { rotateY: -86 } : { rotateY: 0 }}
                      transition={{
                        delay: triggered ? 0.25 : 0,
                        duration: triggered ? 1.4 : 0,
                        ease: [0.55, 0.05, 0.22, 1],
                      }}
                    >
                      <CarvedDoorLeaf flip />
                    </motion.div>

                    {/* Center Seam Light Crack */}
                    <motion.div
                      className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-white blur-[2px]"
                      initial={{ opacity: 0, scaleY: 0 }}
                      animate={
                        triggered
                          ? { opacity: [0, 1, 0], scaleY: [0, 1, 1] }
                          : { opacity: 0, scaleY: 0 }
                      }
                      transition={{ duration: 0.85 }}
                    />
                  </div>
                </motion.div>

                {/* Native Button Trigger */}
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open Marble Palace 3D wedding invitation"
                  className={`absolute inset-0 z-20 flex flex-col items-center justify-end gap-2 pb-6 px-6 cursor-pointer transition-opacity duration-400 ${
                    triggered ? "opacity-0 pointer-events-none" : "opacity-100"
                  }`}
                >
                  <span className="font-cinzel text-[10px] tracking-[0.22em] uppercase px-5 py-2 rounded-full bg-[#ffffff]/92 border border-[#0e6b63]/35 text-[#0e6b63] shadow-md">
                    {mpData.cta.pill}
                  </span>
                  <span className="pk-intro-action font-jost text-[10px] font-semibold tracking-[0.25em] uppercase text-[#2e383b] bg-white/80 px-3 py-0.5 rounded-full">
                    {mpData.cta.sub}
                  </span>
                </button>
              </motion.div>
            )}

            {/* SCENE 2: FOUNTAIN COLONNADE & EMERALD 'hक' MONOGRAM */}
            {scene === 2 && (
              <motion.div
                key="mpg-scene-2"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: 0.75 }}
                className="absolute inset-0 bg-gradient-to-b from-[#cde8f6] via-[#ebf6fc] to-[#6a8f49]"
              >
                {/* 3-Arch Scalloped White Marble Colonnade + Fountain */}
                <svg viewBox="0 0 460 320" className="absolute bottom-[12%] inset-x-0 w-full h-[48%] pointer-events-none" aria-hidden="true">
                  <rect x="16" y="42" width="428" height="240" fill="#f4f6f8" stroke="#c8cfd4" strokeWidth="2" />
                  {/* Balustrade Terrace Top */}
                  <rect x="16" y="16" width="428" height="26" fill="#eef1f3" stroke="#c8cfd4" strokeWidth="1.5" />
                  {/* 3 Scalloped Colonnade Niches */}
                  {[36, 168, 300].map((nx) => (
                    <path
                      key={nx}
                      d={`M${nx} 276 L${nx} 122 Q${nx + 62} 76 ${nx + 124} 122 L${nx + 124} 276 Z`}
                      fill="#d6eaf5"
                      stroke="#c2c9cf"
                      strokeWidth="2"
                    />
                  ))}
                </svg>
                <div className="pointer-events-none absolute left-1/2 bottom-[16%] -translate-x-1/2 w-32">
                  <MarbleFountain className="w-full h-auto" />
                </div>

                {/* Tropical Palm Leaves Foreground */}
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#3a5522] via-[#557935] to-transparent" />

                {/* Top Couple Intro */}
                <div className="relative z-10 flex flex-col items-center text-center px-6 pt-8">
                  <HKMonogram className="w-24 h-24" />
                  <h2 className="mt-1 font-great-vibes text-[40px] leading-none text-[#2c3e42]">
                    {mpData.couple}
                  </h2>
                  <p className="mt-2 font-cinzel text-[10px] tracking-[0.18em] text-[#45565a] font-semibold">
                    {mpData.scene2.tagline}
                  </p>
                </div>
              </motion.div>
            )}

            {/* SCENE 3: WELCOME DINNER ("A Toast to Love") */}
            {scene === 3 && (
              <motion.div
                key="mpg-scene-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                className="absolute inset-0 bg-gradient-to-b from-[#0b1530] via-[#173059] to-[#245e78]"
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {stars.map((s, idx) => (
                    <span
                      key={idx}
                      className="mpg-star absolute block"
                      style={{
                        left: s.left,
                        top: s.top,
                        width: s.size,
                        height: s.size,
                        animationDelay: s.delay,
                        animationDuration: s.duration,
                      }}
                    />
                  ))}
                </div>

                {/* Lakeside Floral Arch, Fountain & Red Canopy Boat */}
                <svg viewBox="0 0 460 280" className="absolute top-[10%] inset-x-0 w-full h-[46%] pointer-events-none" aria-hidden="true">
                  <rect x="0" y="160" width="460" height="120" fill="#2e6b82" opacity="0.65" />
                  {/* Floral Fairy-Light Square Arch */}
                  <rect x="176" y="72" width="108" height="118" fill="none" stroke="#f7e3b5" strokeWidth="7" />
                  {/* Red Canopy Boat */}
                  <path d="M330 168 L398 168 L388 182 L340 182 Z" fill="#fbf7ee" />
                  <rect x="338" y="148" width="52" height="20" fill="#b82c36" rx="3" />
                  {/* Champagne Clink Silhouette */}
                  <path d="M100 180 L132 135 M164 180 L132 135" stroke="#fff3c4" strokeWidth="2.5" opacity="0.7" />
                </svg>

                <DeckledEventCard
                  {...mpData.scene3}
                  accentColor="#1e2d4d"
                  foilColor="#c8a355"
                  floralAccent="#e8d094"
                />
              </motion.div>
            )}

            {/* SCENE 4: BRUNCH ("The Bridgerton Gala") */}
            {scene === 4 && (
              <motion.div
                key="mpg-scene-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                className="absolute inset-0 bg-gradient-to-b from-[#cbe8f7] via-[#e9f4fa] to-[#789d56]"
              >
                {/* Pastel Rainbow Arc, Hanging Crystal Chandeliers & Pink-White Regency Gazebo */}
                <svg viewBox="0 0 460 280" className="absolute top-0 inset-x-0 w-full h-[54%] pointer-events-none" aria-hidden="true">
                  <path d="M-20 190 Q230 20 480 190" fill="none" stroke="#f7b6ca" strokeWidth="14" opacity="0.45" />
                  <path d="M-20 204 Q230 34 480 204" fill="none" stroke="#f7df9c" strokeWidth="10" opacity="0.45" />
                  {/* Pink-and-White Striped Regency Gazebo */}
                  <path d="M240 156 L310 108 L380 156 Z" fill="#f3b6cb" stroke="#ffffff" strokeWidth="3" />
                  <rect x="250" y="156" width="120" height="84" fill="#f9edf1" stroke="#e4a2b8" strokeWidth="2" />
                  {/* Blossom Trees Left/Right */}
                  <circle cx="42" cy="150" r="56" fill="#f4a8be" opacity="0.85" />
                  <circle cx="418" cy="140" r="48" fill="#f4a8be" opacity="0.85" />
                </svg>

                <DeckledEventCard
                  {...mpData.scene4}
                  accentColor="#766a32"
                  foilColor="#c2a35b"
                  floralAccent="#b687c7"
                />
              </motion.div>
            )}

            {/* SCENE 5: SANGEET ("Jashn-E-Ishq") */}
            {scene === 5 && (
              <motion.div
                key="mpg-scene-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                className="absolute inset-0 bg-gradient-to-b from-[#161224] via-[#2b2038] to-[#3c2432]"
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {stars.map((s, idx) => (
                    <span
                      key={idx}
                      className="mpg-star absolute block"
                      style={{
                        left: s.left,
                        top: s.top,
                        width: s.size,
                        height: s.size,
                        animationDelay: s.delay,
                        animationDuration: s.duration,
                      }}
                    />
                  ))}
                </div>

                {/* Illuminated Golden Rajasthani Palace + Couple Holding Sparklers */}
                <svg viewBox="0 0 460 280" className="absolute top-[10%] inset-x-0 w-full h-[46%] pointer-events-none" aria-hidden="true">
                  <rect x="44" y="96" width="372" height="128" fill="#a87634" opacity="0.88" />
                  <path d="M180 96 Q230 48 280 96 Z" fill="#d9a44b" />
                  {[72, 136, 200, 264, 328].map((ax) => (
                    <path key={ax} d={`M${ax} 224 L${ax} 152 Q${ax + 24} 130 ${ax + 48} 152 L${ax + 48} 224 Z`} fill="#f7c86b" opacity="0.65" />
                  ))}
                  {/* Sparkler Bursts & Couple */}
                  <circle cx="192" cy="108" r="14" fill="#fff2a6" opacity="0.65" />
                  <circle cx="272" cy="102" r="14" fill="#fff2a6" opacity="0.65" />
                  <rect x="200" y="148" width="22" height="72" rx="8" fill="#c7cbd1" />
                  <rect x="236" y="142" width="24" height="78" rx="8" fill="#173842" />
                </svg>

                <DeckledEventCard
                  {...mpData.scene5}
                  accentColor="#6e1e32"
                  foilColor="#c89a4b"
                  floralAccent="#b3243b"
                />
              </motion.div>
            )}

            {/* SCENE 6: BHAAT & MAYRA ("Rasmon ka Rishta") */}
            {scene === 6 && (
              <motion.div
                key="mpg-scene-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                className="absolute inset-0 bg-gradient-to-b from-[#d8edf6] via-[#f2e8dc] to-[#cfa982]"
              >
                {/* Pink-and-Gold Jaali Mughal Screens, Marigolds & Cane Peacock Chairs */}
                <svg viewBox="0 0 460 280" className="absolute top-[8%] inset-x-0 w-full h-[48%] pointer-events-none" aria-hidden="true">
                  <rect x="118" y="48" width="224" height="176" fill="none" stroke="#e28ca6" strokeWidth="5" />
                  <path d="M168 224 L168 122 Q230 78 292 122 L292 224" fill="none" stroke="#c89a4b" strokeWidth="4" />
                  {/* Cane Peacock Chairs */}
                  <circle cx="176" cy="176" r="24" fill="#cfa670" stroke="#9a723a" strokeWidth="2" />
                  <circle cx="284" cy="176" r="24" fill="#cfa670" stroke="#9a723a" strokeWidth="2" />
                  {/* Pink Floral Cushions */}
                  <circle cx="176" cy="182" r="10" fill="#e87a9c" />
                  <circle cx="284" cy="182" r="10" fill="#e87a9c" />
                  {/* Parasol Monkey Motif Perched Top-Right */}
                  <path d="M312 32 Q336 12 360 32 Z" fill="#e87a9c" />
                  <circle cx="336" cy="48" r="9" fill="#9e5a38" />
                </svg>

                <DeckledEventCard
                  {...mpData.scene6}
                  accentColor="#9e6d2c"
                  foilColor="#c89a4b"
                  floralAccent="#f2a629"
                />
              </motion.div>
            )}

            {/* SCENE 7: WEDDING ("Shagna di Shaam") */}
            {scene === 7 && (
              <motion.div
                key="mpg-scene-7"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                className="absolute inset-0 bg-gradient-to-b from-[#d8e8f3] via-[#f3e3df] to-[#d9bcc4]"
              >
                {/* Golden Sandstone Palace, Pink Mandap & Blush-Pink Floral Elephants */}
                <svg viewBox="0 0 460 280" className="absolute top-[8%] inset-x-0 w-full h-[48%] pointer-events-none" aria-hidden="true">
                  <path d="M160 88 Q230 28 300 88 Z" fill="#dfc08b" stroke="#b98b4c" strokeWidth="2" />
                  <rect x="130" y="88" width="200" height="86" fill="#ebd3aa" />
                  {/* Pink Blossom Mandap */}
                  <rect x="150" y="138" width="160" height="14" fill="#e87a9c" />
                  {/* Symmetrical Blush-Pink Floral Elephants */}
                  <ellipse cx="144" cy="202" rx="34" ry="24" fill="#e3a6b6" />
                  <ellipse cx="316" cy="202" rx="34" ry="24" fill="#e3a6b6" />
                  <rect x="128" y="192" width="32" height="22" fill="#fbf7ee" stroke="#c89a4b" strokeWidth="1.5" />
                  <rect x="300" y="192" width="32" height="22" fill="#fbf7ee" stroke="#c89a4b" strokeWidth="1.5" />
                </svg>

                <DeckledEventCard
                  {...mpData.scene7}
                  accentColor="#8a4b63"
                  foilColor="#c9a578"
                  floralAccent="#d98aa3"
                />
              </motion.div>
            )}

            {/* SCENE 8: CLOSING — SCALLOPED SILVER-DAMASK ARCH CARTOUCHE */}
            {scene === 8 && (
              <motion.div
                key="mpg-scene-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 bg-[#f7f7f5] text-[#405254]"
              >
                {/* Silver-Grey Scalloped Mughal Arch Cartouche */}
                <svg viewBox="0 0 460 720" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                  <rect x="10" y="10" width="440" height="645" fill="none" stroke="#b5bdc2" strokeWidth="2" />
                  <path
                    d="M36 642 L36 168 Q36 86 128 58 Q186 42 230 20 Q274 42 332 58 Q424 86 424 168 L424 642 Z"
                    fill="#eef4f7"
                    stroke="#9ba6ad"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M44 634 L44 172 Q44 94 132 68 Q188 52 230 31 Q272 52 328 68 Q416 94 416 172 L416 634 Z"
                    fill="none"
                    stroke="#b7c0c6"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-10 pb-12">
                  <HKMonogram className="w-20 h-20" />
                  <h3 className="font-great-vibes text-[34px] leading-none text-[#2c3e42]">
                    {mpData.couple}
                  </h3>

                  <p className="mt-3 font-cinzel text-[9.5px] tracking-[0.16em] text-[#5c6a6d] font-semibold">
                    {mpData.scene8.blessingsLabel}
                  </p>
                  <p className="mt-1 font-cormorant text-[11px] leading-snug text-[#465558] whitespace-pre-line font-semibold">
                    {mpData.scene8.elders}
                  </p>

                  <p className="mt-3 font-cinzel text-[9.5px] tracking-[0.16em] text-[#5c6a6d] font-semibold">
                    {mpData.scene8.regardsLabel}
                  </p>
                  <p className="font-great-vibes text-[28px] leading-tight text-[#0e6b63]">
                    {mpData.scene8.family}
                  </p>

                  <p className="mt-2 font-cinzel text-[10px] leading-snug tracking-[0.16em] text-[#465558] whitespace-pre-line font-semibold">
                    {mpData.scene8.closing}
                  </p>
                  <p className="mt-1 font-great-vibes text-xl text-[#0e6b63]">
                    {mpData.scene8.hashtag}
                  </p>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="mt-4 px-5 py-2 rounded-full bg-[#0e6b63] text-white font-cinzel text-[10px] tracking-[0.2em] uppercase shadow-md hover:bg-[#09514b] transition cursor-pointer"
                  >
                    Replay Gateway ↺
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact 8-Scene Stepper & Playback Controls once opened */}
          {opened && (
            <div className="absolute bottom-2.5 inset-x-3 z-30 flex items-center justify-between gap-2">
              <div className="flex gap-1">
                {([1, 2, 3, 4, 5, 6, 7, 8] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      if (s === 1) {
                        handleReplay();
                      } else {
                        setScene(s);
                      }
                    }}
                    className={`w-5 h-5 rounded-full font-jost text-[10px] font-bold transition cursor-pointer ${
                      scene === s
                        ? "bg-[#0e6b63] text-white"
                        : "bg-white/92 text-[#2e383b] border border-[#9ba6ad]/60"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="px-2.5 py-1 rounded-full bg-[#2e383b]/85 backdrop-blur-sm text-white font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
                >
                  {paused ? "Play ▶" : "Pause ❚❚"}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-2.5 py-1 rounded-full bg-[#2e383b]/85 backdrop-blur-sm text-white font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
                >
                  Replay ↺
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
