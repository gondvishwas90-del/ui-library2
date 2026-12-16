"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import ujData from "../data/udaivilasJharokhaCoded.json";

type SceneStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const STARS = Array.from({ length: 24 }, (_, i) => ({
  left: `${8 + ((i * 41 + 13) % 84)}%`,
  top: `${6 + ((i * 29 + 7) % 42)}%`,
  size: `${2 + (i % 3)}px`,
  delay: `${((i * 0.29) % 2.6).toFixed(2)}s`,
  duration: `${(2.1 + ((i * 0.37) % 1.9)).toFixed(2)}s`,
}));

const SCENE_DURATION_MS: Record<SceneStep, number> = {
  1: 1800,
  2: 6500,
  3: 6500,
  4: 6500,
  5: 6500,
  6: 7000,
  7: 0,
};

function JharokhaIvoryFrame() {
  return (
    <svg
      viewBox="0 0 460 720"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-20 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ujIvory" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#efe4d7" />
          <stop offset="50%" stopColor="#faf3eb" />
          <stop offset="100%" stopColor="#e6d7c6" />
        </linearGradient>
        <radialGradient id="ujRosette" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d9aa56" />
          <stop offset="65%" stopColor="#a67932" />
          <stop offset="100%" stopColor="#5e431a" />
        </radialGradient>
      </defs>

      {/* Outer Spandrel & Cusped Jharokha Arch Cutout */}
      <path
        d="M0 0 H460 V720 H428 V245 Q428 148 370 112 Q335 90 296 76 Q256 62 230 32 Q204 62 164 76 Q125 90 90 112 Q32 148 32 245 V720 H0 Z"
        fill="url(#ujIvory)"
        stroke="#c9b39c"
        strokeWidth="1.5"
      />
      {/* Inner Carved Arch Trim */}
      <path
        d="M36 720 V248 Q36 154 94 118 Q128 96 168 82 Q206 68 230 40 Q254 68 292 82 Q332 96 366 118 Q424 154 424 248 V720"
        fill="none"
        stroke="#b89d82"
        strokeWidth="2.2"
      />

      {/* Left & Right Fluted Marble Pillars with Lotus Capitals */}
      {[0, 428].map((px) => (
        <g key={px}>
          <rect x={px} y="232" width="32" height="488" fill="url(#ujIvory)" stroke="#c7b29c" strokeWidth="1.2" />
          <line x1={px + 10} y1="255" x2={px + 10} y2="710" stroke="#cbb7a2" strokeWidth="1.2" />
          <line x1={px + 22} y1="255" x2={px + 22} y2="710" stroke="#cbb7a2" strokeWidth="1.2" />
          {/* Lotus Capital */}
          <rect x={px - 2} y="222" width="36" height="16" rx="3" fill="#f7eee4" stroke="#b89d82" strokeWidth="1.2" />
        </g>
      ))}

      {/* Top-Left & Top-Right Golden Sunburst Lotus Rosettes */}
      {[
        { cx: 52, cy: 52 },
        { cx: 408, cy: 52 },
      ].map(({ cx, cy }, idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="22" fill="#fbf6ef" stroke="#c9b39c" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r="15" fill="url(#ujRosette)" />
          <circle cx={cx} cy={cy} r="6" fill="#f2d590" />
        </g>
      ))}
    </svg>
  );
}

function GaneshaIcon({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <circle cx="30" cy="30" r="26" fill="none" stroke="#9e7432" strokeWidth="1.4" strokeDasharray="3 2" />
      <path
        d="M30 14 Q36 10 38 16 Q44 22 39 28 Q34 32 32 38 Q34 44 40 42"
        fill="none"
        stroke="#4f3b2a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M22 20 Q16 26 20 34 M38 20 Q44 26 40 34" fill="none" stroke="#9e7432" strokeWidth="2" strokeLinecap="round" />
      <circle cx="30" cy="18" r="2.2" fill="#d6457a" />
    </svg>
  );
}

function DateOrnamentDivider({
  month,
  dayLine,
  year,
  textColor = "#4a3324",
  lineColor = "#8a684b",
}: {
  month: string;
  dayLine: string;
  year: string;
  textColor?: string;
  lineColor?: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-2 font-cinzel text-[10px] tracking-[0.14em]" style={{ color: textColor }}>
        <span className="border-y py-0.5 px-1.5" style={{ borderColor: lineColor }}>
          {month}
        </span>
        <span className="whitespace-pre-line text-center font-semibold leading-tight text-[11px]">
          {dayLine}
        </span>
        <span className="border-y py-0.5 px-1.5" style={{ borderColor: lineColor }}>
          {year}
        </span>
      </div>
    </div>
  );
}

function EventBlock({
  month,
  dayLine,
  year,
  title,
  time,
  titleColor,
  textColor = "#4a3324",
  lineColor = "#8a684b",
  paddingTop = "pt-16",
}: {
  month: string;
  dayLine: string;
  year: string;
  title: string;
  time: string;
  titleColor: string;
  textColor?: string;
  lineColor?: string;
  paddingTop?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.15 }}
      className={`relative z-10 flex flex-col items-center text-center px-12 ${paddingTop}`}
    >
      <DateOrnamentDivider
        month={month}
        dayLine={dayLine}
        year={year}
        textColor={textColor}
        lineColor={lineColor}
      />
      <h3
        className="mt-3 font-great-vibes text-[44px] leading-none"
        style={{ color: titleColor }}
      >
        {title}
      </h3>
      <p
        className="mt-2 font-cinzel text-xs tracking-[0.2em] font-semibold"
        style={{ color: textColor }}
      >
        {time}
      </p>
      <p
        className="mt-2 font-cormorant text-xs font-semibold tracking-[0.06em]"
        style={{ color: textColor }}
      >
        {ujData.venue}
      </p>
      <p
        className="font-cormorant text-[11px] opacity-85"
        style={{ color: textColor }}
      >
        {ujData.city}
      </p>
    </motion.div>
  );
}

export default function UdaivilasJharokhaGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [inView, setInView] = useState(true);
  const [triggered, setTriggered] = useState(false);
  const [opened, setOpened] = useState(false);
  const [scene, setScene] = useState<SceneStep>(1);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);

  const stars = useMemo(() => STARS, []);

  // Pause CSS animations when out of viewport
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

  // Auto-advance Scenes 2 -> 7 once opened
  useEffect(() => {
    if (!opened || paused || scene === 1 || scene === 7) return;
    const delay = SCENE_DURATION_MS[scene];
    const t = setTimeout(() => {
      setScene((s) => (s < 7 ? ((s + 1) as SceneStep) : s));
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
      className={`w-full bg-[#f4e9df] text-[#4a3324] border-b border-[#b89d82]/35 ${
        !inView ? "ujg-paused" : ""
      }`}
    >
      <SectionHeader
        number="10"
        title="UDAIVILAS JHAROKHA GATEWAY — PURE 3D CODE"
        description=""
      />

      {/* Centered Portrait Stage (Zero <video>, Persistent Ivory Jharokha Arch + 7 Watercolor Scenes) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-gradient-to-b from-[#f6ece3] via-[#efe1d4] to-[#e6d5c5]">
        <div className="relative w-full max-w-[460px] h-[85vh] min-h-[650px] sm:rounded-2xl overflow-hidden isolate bg-[#f6ece3] shadow-[0_26px_64px_-20px_rgba(74,51,36,0.35)] border border-[#b89d82]/40">
          {/* Persistent Ivory Jharokha Arch & Golden Sunburst Rosettes */}
          <JharokhaIvoryFrame />

          <AnimatePresence mode="wait">
            {/* SCENE 1: WELCOME GATE — KABIR & ADVIKA + TWIN PEACOCKS + MAGENTA 'KA' SEAL */}
            {scene === 1 && (
              <motion.div
                key={`ujg-scene-1-${cycle}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.6 } }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 bg-gradient-to-b from-[#f7e7dc] via-[#fbf2eb] to-[#d9d0c7]"
              >
                {/* Open Terrace Balustrade, Blue Horizon Domes & Diamond Courtyard Floor */}
                <svg
                  viewBox="0 0 460 320"
                  className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[46%]"
                  aria-hidden="true"
                >
                  {/* Blue Horizon Domes */}
                  <path d="M54 115 Q68 96 82 115 Z" fill="#2e5f8a" />
                  <path d="M378 115 Q392 96 406 115 Z" fill="#2e5f8a" />
                  {/* Tropical Banana Leaves Behind Balustrade */}
                  {[125, 175, 285, 335].map((lx) => (
                    <path
                      key={lx}
                      d={`M${lx} 135 Q${lx - 20} 75 ${lx + 6} 45 Q${lx + 26} 78 ${lx + 8} 135 Z`}
                      fill="#628a3e"
                    />
                  ))}
                  {/* Ivory Terrace Balustrade */}
                  <rect x="28" y="108" width="404" height="28" fill="#f7eee6" stroke="#c9b39c" strokeWidth="1.5" />
                  {/* Geometric Diamond-Star Courtyard Floor */}
                  <rect x="28" y="136" width="404" height="184" fill="#e8ded2" />
                  {[60, 140, 220, 300, 380].map((fx) => (
                    <g key={fx}>
                      <polygon points={`${fx},160 ${fx + 32},180 ${fx},200 ${fx - 32},180`} fill="#6f8496" opacity="0.55" />
                      <polygon points={`${fx + 32},205 ${fx + 64},225 ${fx + 32},245 ${fx},225`} fill="#b09c84" opacity="0.55" />
                    </g>
                  ))}
                  {/* Symmetrical Royal Blue-Emerald Peacocks Facing Inward */}
                  <g transform="translate(115, 178)">
                    <path d="M-50 22 Q-12 0 18 14 L-8 34 Z" fill="#3a8458" />
                    <ellipse cx="14" cy="14" rx="11" ry="7" fill="#185c94" />
                    <circle cx="24" cy="2" r="5" fill="#185c94" />
                  </g>
                  <g transform="translate(345, 178) scale(-1, 1)">
                    <path d="M-50 22 Q-12 0 18 14 L-8 34 Z" fill="#3a8458" />
                    <ellipse cx="14" cy="14" rx="11" ry="7" fill="#185c94" />
                    <circle cx="24" cy="2" r="5" fill="#185c94" />
                  </g>
                </svg>

                {/* Ganesha + Circular Magenta 'KA' Seal + Kabir & Advika */}
                <motion.div
                  className="relative z-10 flex flex-col items-center text-center px-12 pt-14"
                  animate={triggered ? { scale: 1.08, opacity: 0.4 } : { scale: 1, opacity: 1 }}
                  transition={{ duration: 1.1 }}
                >
                  <GaneshaIcon className="w-9 h-9" />

                  {/* Circular Magenta 'KA' Monogram Crest */}
                  <div className="relative mt-2 w-24 h-24 rounded-full border-2 border-[#d6457a]/75 flex flex-col items-center justify-center bg-[#fbf2eb]/65 shadow-sm">
                    <span className="font-cinzel text-[6.5px] tracking-[0.16em] text-[#a6345d] uppercase">
                      {ujData.scene1.arcLeft}
                    </span>
                    <span className="font-great-vibes text-[34px] leading-none text-[#d6457a] my-0.5">
                      {ujData.scene1.monogram}
                    </span>
                    <span className="font-cinzel text-[6.5px] tracking-[0.16em] text-[#a6345d] uppercase">
                      {ujData.scene1.arcRight}
                    </span>
                  </div>

                  <h2 className="mt-2 font-great-vibes text-[40px] leading-tight text-[#d6457a]">
                    {ujData.scene1.couple}
                  </h2>
                </motion.div>

                {/* Tap to Enter Trigger */}
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open Udaivilas Jharokha wedding invitation"
                  className={`absolute inset-0 z-30 flex flex-col items-center justify-end gap-2 pb-6 px-6 cursor-pointer transition-opacity duration-400 ${
                    triggered ? "opacity-0 pointer-events-none" : "opacity-100"
                  }`}
                >
                  <span className="font-cinzel text-[10px] tracking-[0.2em] uppercase px-5 py-2 rounded-full bg-[#fffaf4]/95 border border-[#d6457a]/45 text-[#7a314c] shadow-md">
                    {ujData.cta.pill}
                  </span>
                  <span className="pk-intro-action font-jost text-[10px] font-semibold tracking-[0.25em] uppercase text-[#4a3324] bg-[#fffaf4]/85 px-3 py-0.5 rounded-full">
                    {ujData.cta.sub}
                  </span>
                </button>
              </motion.div>
            )}

            {/* SCENE 2: FORMAL INVITATION — PURPLE WISTERIA & SHRUBS */}
            {scene === 2 && (
              <motion.div
                key="ujg-scene-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 bg-gradient-to-b from-[#f7e7dc] via-[#fbf3ed] to-[#e9ddd3]"
              >
                {/* Hanging Purple Wisteria Clusters Framing Upper Arch Sides */}
                <svg viewBox="0 0 460 150" className="pointer-events-none absolute top-4 inset-x-0 w-full h-36 z-10" aria-hidden="true">
                  {[68, 102, 358, 392].map((wx, i) => (
                    <g key={wx}>
                      <ellipse cx={wx} cy={76 + (i % 2) * 16} rx="10" ry="24" fill="#9a6cb0" opacity="0.82" />
                      <ellipse cx={wx + (wx < 230 ? -6 : 6)} cy={92 + (i % 2) * 12} rx="7" ry="16" fill="#b78ecc" opacity="0.78" />
                    </g>
                  ))}
                </svg>

                {/* Bottom Green Flowering Shrubs */}
                <svg viewBox="0 0 460 130" className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-32" aria-hidden="true">
                  {[85, 165, 230, 295, 375].map((sx, i) => (
                    <circle key={sx} cx={sx} cy={112 - (i % 2) * 18} r={44 + (i % 2) * 14} fill={i % 2 === 0 ? "#4e7042" : "#678c56"} />
                  ))}
                </svg>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.15 }}
                  className="relative z-10 flex flex-col items-center text-center px-12 pt-16"
                >
                  <GaneshaIcon className="w-8 h-8" />
                  <p className="mt-1.5 font-cinzel text-[9px] tracking-[0.18em] text-[#5e4434] font-semibold">
                    {ujData.scene2.mantra}
                  </p>
                  <p className="mt-2 font-cinzel text-xs tracking-[0.16em] text-[#4a3324] font-semibold">
                    {ujData.scene2.hosts}
                  </p>
                  <p className="mt-1.5 font-cormorant text-[11px] leading-snug text-[#5e4434] whitespace-pre-line font-medium">
                    {ujData.scene2.invite}
                  </p>
                  <h3 className="mt-2 font-great-vibes text-[40px] leading-none text-[#8e476e]">
                    {ujData.scene2.groom}
                  </h3>
                  <span className="font-cormorant italic text-xs text-[#6e5242] my-0.5">
                    {ujData.scene2.connector}
                  </span>
                  <h3 className="font-great-vibes text-[40px] leading-none text-[#8e476e]">
                    {ujData.scene2.bride}
                  </h3>
                  <p className="mt-2 font-cinzel text-[9px] tracking-[0.12em] text-[#5e4434]">
                    {ujData.scene2.brideParents}
                  </p>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 3: MEHENDI — MULTI-COLOR SHAMIANA & GEOMETRIC FLOOR */}
            {scene === 3 && (
              <motion.div
                key="ujg-scene-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 bg-gradient-to-b from-[#d2ecfa] via-[#f4eee9] to-[#dcd4ca]"
              >
                {/* Hanging Yellow/Pink Tassel Garlands */}
                {[18, 28, 72, 82].map((pct, i) => (
                  <div
                    key={pct}
                    aria-hidden="true"
                    className="ujg-sway pointer-events-none absolute top-14 flex flex-col items-center"
                    style={{ left: `${pct}%`, animationDelay: `${i * 0.5}s` }}
                  >
                    <span className="w-px h-14 bg-[#d6457a]/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#f0b429]" />
                  </div>
                ))}

                {/* Draped Multi-Colored Shamiana Canopy & Geometric Floor */}
                <svg viewBox="0 0 460 260" className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[46%]" aria-hidden="true">
                  <path d="M28 72 Q125 140 230 62 Q335 140 432 72 L432 96 Q335 162 230 88 Q125 162 28 96 Z" fill="#d6457a" opacity="0.88" />
                  <path d="M90 78 Q160 128 230 68 Q300 128 370 78 L370 98 Q300 144 230 88 Q160 144 90 98 Z" fill="#f0b429" opacity="0.82" />
                  <rect x="28" y="168" width="404" height="92" fill="#e6dfd8" />
                  {[60, 140, 220, 300, 380].map((fx) => (
                    <polygon key={fx} points={`${fx},185 ${fx + 28},205 ${fx},225 ${fx - 28},205`} fill="#54386e" opacity="0.72" />
                  ))}
                </svg>

                <EventBlock
                  {...ujData.scene3}
                  titleColor="#d6457a"
                  paddingTop="pt-28"
                />
              </motion.div>
            )}

            {/* SCENE 4: HALDI — WARM SUNLIT MARIGOLDS & BLUE CERAMIC VASE */}
            {scene === 4 && (
              <motion.div
                key="ujg-scene-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 bg-gradient-to-b from-[#fff5cf] via-[#fcead7] to-[#f4dfb6]"
              >
                {/* Blue Ceramic Vase & Marigolds at Bottom Center */}
                <svg viewBox="0 0 460 220" className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[40%]" aria-hidden="true">
                  {/* Golden Marigolds Left/Right */}
                  {[56, 98, 138, 322, 362, 404].map((mx, i) => (
                    <circle key={mx} cx={mx} cy={176 - (i % 2) * 20} r="22" fill={i % 2 === 0 ? "#f29d18" : "#f7c325"} />
                  ))}
                  {/* Blue Patterned Ceramic Vase */}
                  <ellipse cx="230" cy="176" rx="34" ry="38" fill="#2e6b8e" />
                  <rect x="212" y="136" width="36" height="14" fill="#3b82ab" />
                  {/* Overflowing Blossoms */}
                  <circle cx="212" cy="122" r="14" fill="#f78b25" />
                  <circle cx="246" cy="124" r="14" fill="#e64538" />
                  <circle cx="230" cy="108" r="16" fill="#f7c325" />
                </svg>

                <EventBlock
                  {...ujData.scene4}
                  titleColor="#c97d16"
                  paddingTop="pt-28"
                />
              </motion.div>
            )}

            {/* SCENE 5: PHERE — GOLDEN SUNSET + CAPARISONED ELEPHANT & PAVILION */}
            {scene === 5 && (
              <motion.div
                key="ujg-scene-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 bg-gradient-to-b from-[#dfe8ef] via-[#fae3c0] to-[#f2a65a]"
              >
                {/* Top Gold Paisley Crest */}
                <svg viewBox="0 0 120 70" className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-20 h-12 z-10" aria-hidden="true">
                  <path d="M60 12 Q78 28 60 54 Q42 28 60 12 Z" fill="#a67932" />
                  <path d="M36 32 Q48 16 56 38 Q40 44 36 32 Z" fill="#c69648" />
                  <path d="M84 32 Q72 16 64 38 Q80 44 84 32 Z" fill="#c69648" />
                </svg>

                {/* Vermilion Palace Pavilion & Marching Elephant */}
                <svg viewBox="0 0 460 220" className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[38%]" aria-hidden="true">
                  {/* Right Vermilion & Royal-Blue Pavilion */}
                  <rect x="275" y="72" width="135" height="128" fill="#d94426" />
                  <path d="M300 185 L300 112 Q342 84 385 112 L385 185 Z" fill="#1e4472" />
                  {/* Left Marching Royal Elephant */}
                  <ellipse cx="144" cy="148" rx="44" ry="32" fill="#6b635b" />
                  <rect x="116" y="128" width="54" height="36" fill="#d94426" stroke="#f7c325" strokeWidth="2.5" />
                  <rect x="128" y="102" width="32" height="26" fill="#d9a44b" />
                  <path d="M126 102 Q144 82 162 102 Z" fill="#f7c325" />
                </svg>

                <EventBlock
                  {...ujData.scene5}
                  titleColor="#c74338"
                  paddingTop="pt-28"
                />
              </motion.div>
            )}

            {/* SCENE 6: RECEPTION — MIDNIGHT ESPRESSO SKY, 3 CHANDELIERS & FIREWORKS */}
            {scene === 6 && (
              <motion.div
                key="ujg-scene-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 bg-gradient-to-b from-[#21120e] via-[#341c16] to-[#4a2b20]"
              >
                {/* Twinkling Stars & Firework Bursts */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {stars.map((s, idx) => (
                    <span
                      key={idx}
                      className="ujg-star absolute block"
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

                {/* 3 Swaying Crystal Chandeliers */}
                {[24, 50, 76].map((pct, i) => (
                  <div
                    key={pct}
                    aria-hidden="true"
                    className="ujg-sway pointer-events-none absolute top-14 -translate-x-1/2 flex flex-col items-center"
                    style={{ left: `${pct}%`, animationDelay: `${i * 0.45}s` }}
                  >
                    <span className="w-px h-7 bg-[#f2d590]/80" />
                    <span className="w-9 h-7 rounded-b-full border border-[#f2d590] bg-gradient-to-b from-[#fff5cf]/80 to-[#c9963f]/70 shadow-[0_0_16px_rgba(247,213,138,0.65)]" />
                  </div>
                ))}

                {/* Lit Chhatri, Vermilion Pavilion & Red Rose Bed at Bottom */}
                <svg viewBox="0 0 460 200" className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[35%]" aria-hidden="true">
                  <path d="M58 106 Q104 62 150 106 Z" fill="#ebd29e" />
                  <rect x="64" y="106" width="80" height="70" fill="#d9b778" opacity="0.88" />
                  <rect x="260" y="96" width="126" height="80" fill="#d94426" opacity="0.9" />
                  <rect x="28" y="168" width="404" height="32" fill="#a82c42" />
                </svg>

                <EventBlock
                  {...ujData.scene6}
                  titleColor="#f0cf88"
                  textColor="#fbf2e4"
                  lineColor="#c8a462"
                  paddingTop="pt-28"
                />
              </motion.div>
            )}

            {/* SCENE 7: FAMILY HOSTS, SPECIAL REQUEST & ESTABLISHMENTS */}
            {scene === 7 && (
              <motion.div
                key="ujg-scene-7"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                transition={{ duration: 0.75 }}
                className="absolute inset-0 bg-gradient-to-b from-[#f7e7dc] via-[#fbf3ed] to-[#efe0d4]"
              >
                {/* Golden Beaded Festoon Strands */}
                <svg viewBox="0 0 460 110" className="pointer-events-none absolute top-6 inset-x-0 w-full h-24 z-10" aria-hidden="true">
                  <path d="M88 44 Q230 92 372 44" fill="none" stroke="#a67932" strokeWidth="2" strokeDasharray="4 6" />
                  <path d="M120 34 Q230 72 340 34" fill="none" stroke="#859e4b" strokeWidth="2" strokeDasharray="3 7" />
                </svg>

                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-12 pb-10 pt-10">
                  {ujData.scene7.groups.map((g) => (
                    <div key={g.heading} className="mt-2.5">
                      <p className="font-cormorant text-[13px] font-bold text-[#4a3324]">
                        {g.heading}
                      </p>
                      <p className="font-cormorant text-[11.5px] leading-snug text-[#5e4434] whitespace-pre-line">
                        {g.names}
                      </p>
                    </div>
                  ))}

                  <p className="mt-3 font-great-vibes text-2xl text-[#6e4c36]">
                    {ujData.scene7.estLabel}
                  </p>
                  <p className="font-cinzel text-[10px] leading-snug tracking-[0.14em] text-[#4a3324] whitespace-pre-line font-semibold">
                    {ujData.scene7.estNames}
                  </p>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="mt-4 px-5 py-2 rounded-full bg-[#4a3324] text-[#fffaf4] font-cinzel text-[10px] tracking-[0.2em] uppercase shadow-md hover:bg-[#352317] transition cursor-pointer"
                  >
                    Replay Gateway ↺
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact 7-Scene Stepper & Playback Controls once opened */}
          {opened && (
            <div className="absolute bottom-2.5 inset-x-3 z-30 flex items-center justify-between gap-2">
              <div className="flex gap-1">
                {([1, 2, 3, 4, 5, 6, 7] as const).map((s) => (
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
                        ? "bg-[#d6457a] text-white"
                        : "bg-[#fffaf4]/92 text-[#4a3324] border border-[#b89d82]/60"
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
                  className="px-2.5 py-1 rounded-full bg-[#4a3324]/85 backdrop-blur-sm text-[#fffaf4] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
                >
                  {paused ? "Play ▶" : "Pause ❚❚"}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-2.5 py-1 rounded-full bg-[#4a3324]/85 backdrop-blur-sm text-[#fffaf4] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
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
