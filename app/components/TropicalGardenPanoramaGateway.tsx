"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import tgData from "../data/tropicalGardenCoded.json";

type PanelStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const PANEL_DWELL_MS: Record<PanelStep, number> = {
  1: 3600,
  2: 7000,
  3: 6500,
  4: 6500,
  5: 6500,
  6: 7000,
  7: 0,
};

function Butterfly({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 20 C10 6, 2 10, 5 20 C7 25, 14 24, 20 20 Z" fill="#f28c28" stroke="#2c1d11" strokeWidth="1.2" />
      <path d="M20 20 C30 6, 38 10, 35 20 C33 25, 26 24, 20 20 Z" fill="#f7a83b" stroke="#2c1d11" strokeWidth="1.2" />
      <path d="M20 21 C12 22, 9 30, 14 33 C18 35, 20 28, 20 21 Z" fill="#e6721f" stroke="#2c1d11" strokeWidth="1.1" />
      <path d="M20 21 C28 22, 31 30, 26 33 C22 35, 20 28, 20 21 Z" fill="#e6721f" stroke="#2c1d11" strokeWidth="1.1" />
      <line x1="20" y1="12" x2="20" y2="29" stroke="#2c1d11" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BananaLeafCluster({ flip = false }: { flip?: boolean }) {
  const leaves = [
    { top: "-6%", rot: -14, scale: 1.12, c1: "#5e7f34", c2: "#445f23" },
    { top: "6%", rot: 12, scale: 1.18, c1: "#6c8f3e", c2: "#4a6727" },
    { top: "19%", rot: -10, scale: 1.22, c1: "#53722d", c2: "#38501b" },
    { top: "32%", rot: 8, scale: 1.24, c1: "#68893a", c2: "#466123" },
    { top: "45%", rot: -11, scale: 1.22, c1: "#56752f", c2: "#3b541d" },
    { top: "58%", rot: 9, scale: 1.2, c1: "#6a8b3c", c2: "#476224" },
    { top: "71%", rot: -8, scale: 1.16, c1: "#597932", c2: "#3f5920" },
    { top: "83%", rot: 12, scale: 1.12, c1: "#6b8c3d", c2: "#496526" },
  ];
  return (
    <div
      className="relative w-full h-full"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      {leaves.map((l, i) => (
        <svg
          key={i}
          viewBox="0 0 260 120"
          className="absolute -left-6 w-[124%] h-auto drop-shadow-[0_8px_12px_rgba(24,36,14,0.35)]"
          style={{
            top: l.top,
            transform: `rotate(${l.rot}deg) scale(${l.scale})`,
            transformOrigin: "left center",
          }}
        >
          <path
            d="M0 58 Q90 10 248 44 Q212 72 246 82 Q125 112 0 70 Z"
            fill={l.c1}
            stroke={l.c2}
            strokeWidth="2"
          />
          <path d="M0 64 Q120 56 244 62" stroke="#94ad5a" strokeWidth="2.5" fill="none" opacity="0.7" />
          {[40, 80, 120, 160, 200].map((vx) => (
            <path
              key={vx}
              d={`M${vx} 61 Q${vx + 16} 40 ${vx + 24} 28 M${vx} 62 Q${vx + 16} 80 ${vx + 22} 92`}
              stroke="#3b521d"
              strokeWidth="1.2"
              fill="none"
              opacity="0.45"
            />
          ))}
        </svg>
      ))}
    </div>
  );
}

function EventHeadingBlock({
  title,
  sub,
  dayNum,
  monthYear,
  time,
  venue,
  paddingTop = "pt-[18%]",
}: {
  title: string;
  sub?: string;
  dayNum: string;
  monthYear: string;
  time: string;
  venue: string;
  paddingTop?: string;
}) {
  return (
    <div className={`relative z-10 flex flex-col items-center text-center px-12 ${paddingTop} text-[#3e2b1e]`}>
      <h3 className="font-great-vibes text-[40px] leading-[1.02] text-[#3a2619] drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
        {title}
      </h3>
      {sub && (
        <p className="mt-1 font-cormorant italic text-sm text-[#573c2a] font-medium">
          {sub}
        </p>
      )}
      <p className="mt-4 font-cormorant text-[44px] leading-none font-semibold text-[#3a2619]">
        {dayNum}
      </p>
      <p className="mt-0.5 font-cormorant italic text-lg text-[#4a3323]">
        {monthYear}
      </p>
      <p className="mt-2.5 font-cormorant italic text-sm text-[#4a3323] font-semibold">
        {time}
      </p>
      <p className="mt-4 font-cormorant italic text-xs tracking-[0.14em] uppercase text-[#6e4b32]">
        Venue
      </p>
      <p className="font-cormorant text-base font-semibold text-[#3a2619]">
        {venue}
      </p>
    </div>
  );
}

function BraidedGoldDivider() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[6px]"
      style={{
        background:
          "repeating-linear-gradient(135deg, #e4c77b 0 4px, #b48535 4px 8px, #f7e4a3 8px 10px)",
        boxShadow: "0 0 8px rgba(80, 56, 18, 0.35)",
      }}
    />
  );
}

function GardenBaseLawn({ children }: { children?: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 inset-x-0 h-[27%] bg-gradient-to-t from-[#3a5522] via-[#557432] to-[#749343]"
    >
      {/* Classic Cream Garden Balustrade */}
      <div className="absolute -top-6 inset-x-0 h-6 border-t-2 border-b-2 border-[#efe2ce] bg-[repeating-linear-gradient(90deg,#efe2ce_0_6px,transparent_6px_16px)] opacity-90" />
      {children}
      {/* Foreground Coral-Pink Lotuses Placed Clear of Bottom Stepper */}
      <svg viewBox="0 0 460 65" className="absolute bottom-8 inset-x-0 w-full h-14">
        {[26, 74, 386, 434].map((lx, idx) => (
          <g key={lx} transform={`translate(${lx}, ${idx % 2 === 0 ? 44 : 48})`}>
            <ellipse cx="0" cy="4" rx="14" ry="5" fill="#3a5e27" />
            <path d="M-10 0 Q0 -18 10 0 Z" fill="#e84a7f" />
            <path d="M-14 2 Q-5 -10 0 2 Q5 -10 14 2 Z" fill="#f78da7" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function TropicalGardenPanoramaGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [inView, setInView] = useState(true);
  const [curtainsParted, setCurtainsParted] = useState(false);
  const [opened, setOpened] = useState(false);
  const [panel, setPanel] = useState<PanelStep>(1);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);

  // Pause CSS animations when scrolled out of view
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

  // Auto-advance horizontal camera pan across Panels 1 -> 7 once curtains open
  useEffect(() => {
    if (!opened || paused || panel === 7) return;
    const delay = PANEL_DWELL_MS[panel];
    const t = setTimeout(() => {
      setPanel((p) => (p < 7 ? ((p + 1) as PanelStep) : p));
    }, delay);
    return () => clearTimeout(t);
  }, [opened, paused, panel]);

  const handleOpen = () => {
    if (curtainsParted || opened) return;
    clearTimers();
    setCurtainsParted(true);
    setPaused(false);
    timersRef.current.push(
      setTimeout(() => {
        setOpened(true);
      }, 900)
    );
  };

  const handleReplay = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.currentTarget.blur();
    clearTimers();
    setOpened(false);
    setCurtainsParted(false);
    setPaused(false);
    setPanel(1);
    setCycle((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#f4ebe2] text-[#3e2b1e] border-b border-[#c59b48]/30 ${
        !inView ? "tgp-paused" : ""
      }`}
    >
      <SectionHeader
        number="08"
        title="TROPICAL GARDEN GATEWAY — PURE 3D CODE"
        description=""
      />

      {/* Centered Portrait Panorama Viewport (Zero <video>, 100% Pure-Code 3D Botanical Curtains + Horizontal Camera Pan) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-gradient-to-b from-[#f7efe6] via-[#f2e5d8] to-[#ead9c8]">
        <div
          className="relative w-full max-w-[460px] h-[85vh] min-h-[650px] sm:rounded-2xl overflow-hidden isolate bg-[#fad5b8] shadow-[0_26px_64px_-20px_rgba(74,51,35,0.42)] border-2 border-[#c59b48]/60"
          style={{ perspective: 1400 }}
        >
          {/* Braided Metallic-Gold Top, Bottom, Left & Right Frame Trim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 z-30 h-[5px]"
            style={{
              background:
                "repeating-linear-gradient(90deg, #e4c77b 0 6px, #b48535 6px 12px, #f7e4a3 12px 15px)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 z-30 h-[5px]"
            style={{
              background:
                "repeating-linear-gradient(90deg, #e4c77b 0 6px, #b48535 6px 12px, #f7e4a3 12px 15px)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 w-[5px]"
            style={{
              background:
                "repeating-linear-gradient(135deg, #e4c77b 0 4px, #b48535 4px 8px, #f7e4a3 8px 10px)",
            }}
          />

          {/* 7-Panel Continuous Horizontal Garden Panorama Track */}
          <motion.div
            key={`tgp-track-${cycle}`}
            className="flex h-full will-change-transform"
            style={{ width: "700%" }}
            initial={{ x: "0%" }}
            animate={{ x: `-${(panel - 1) * (100 / 7)}%` }}
            transition={{ duration: 1.05, ease: [0.42, 0, 0.2, 1] }}
          >
            {/* PANEL 1: SUNSET COURTYARD, FLUTED PILLARS, FOUNTAIN, PEACOCK & PARTING BANANA-LEAF CURTAINS */}
            <div
              className="relative h-full shrink-0 overflow-hidden"
              style={{
                width: "14.285714%",
                background:
                  "linear-gradient(180deg, #f8c8c4 0%, #fad5b8 48%, #fce7c8 74%, #6a8a3e 100%)",
              }}
            >
              <BraidedGoldDivider />

              {/* Fluted Ivory-Gold Pillars & Swaying Jasmine/Rose Garlands */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3 w-7 bg-gradient-to-r from-[#d6b89a] via-[#f7ebd9] to-[#c59b48] opacity-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-4 w-7 bg-gradient-to-r from-[#c59b48] via-[#f7ebd9] to-[#d6b89a] opacity-90"
              />
              {[12, 22, 74, 84].map((pct, i) => (
                <div
                  key={pct}
                  aria-hidden="true"
                  className="tgp-garland pointer-events-none absolute top-0 flex flex-col items-center"
                  style={{
                    left: `${pct}%`,
                    animationDelay: `${i * 0.6}s`,
                  }}
                >
                  <span className="w-1.5 h-24 border-l-2 border-dashed border-white/90" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#e84a7f]" />
                  <span className="mt-0.5 w-3 h-3.5 rounded-t-full bg-gradient-to-b from-[#e4c77b] to-[#9a6e27]" />
                </div>
              ))}

              {/* Couple Cover Typography */}
              <div className="relative z-10 flex flex-col items-center text-center px-12 pt-[34%]">
                <h2 className="font-great-vibes text-[44px] leading-tight text-[#3e2b1e]">
                  {tgData.panel1.couple}
                </h2>
                <p className="mt-2 font-cinzel text-[11px] tracking-[0.22em] text-[#4a3323] font-semibold">
                  {tgData.panel1.dates}
                </p>
                <p className="mt-1 font-cinzel text-[10px] tracking-[0.26em] text-[#6e4b32]">
                  {tgData.panel1.city}
                </p>
              </div>

              <GardenBaseLawn />

              {/* Tiered Stone Fountain & Peacock (in front of GardenBaseLawn) */}
              <svg
                viewBox="0 0 460 220"
                className="pointer-events-none absolute bottom-[8%] inset-x-0 z-10 w-full h-44"
                aria-hidden="true"
              >
                <ellipse cx="230" cy="186" rx="76" ry="18" fill="#bfe6f2" stroke="#efe2ce" strokeWidth="4" />
                <rect x="218" y="132" width="24" height="52" fill="#e8d6be" />
                <ellipse cx="230" cy="132" rx="44" ry="11" fill="#f6ecdd" stroke="#d6b89a" strokeWidth="2" />
                <rect x="223" y="96" width="14" height="36" fill="#e8d6be" />
                <ellipse cx="230" cy="96" rx="26" ry="7" fill="#f6ecdd" stroke="#d6b89a" strokeWidth="2" />
                {/* Water Arcs */}
                <path d="M230 92 Q212 72 204 94 M230 92 Q248 72 256 94" stroke="#e4f7fc" strokeWidth="2" fill="none" />
                {/* Peacock & Topiary at Bottom-Right */}
                <circle cx="332" cy="166" r="24" fill="#4b682c" />
                <path d="M286 196 Q304 176 312 188 L302 204 Z" fill="#1e5c82" />
                <circle cx="294" cy="176" r="5" fill="#1e5c82" />
              </svg>

              {/* Fluttering Monarch Butterfly */}
              <div className="tgp-butterfly pointer-events-none absolute left-[24%] bottom-[34%] z-10">
                <Butterfly className="w-7 h-7" />
              </div>

              {/* Parting 3D Tropical Banana-Leaf Curtains (Welcome Gate Overlay inside Panel 1) */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[58%] z-20 will-change-transform"
                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                initial={{ x: "0%", rotateY: 0, rotateZ: 0, opacity: 1 }}
                animate={
                  curtainsParted
                    ? { x: "-108%", rotateY: 34, rotateZ: -10, opacity: 0.15 }
                    : { x: "0%", rotateY: 0, rotateZ: 0, opacity: 1 }
                }
                transition={{ duration: 1.35, ease: [0.42, 0, 0.2, 1] }}
              >
                <BananaLeafCluster />
              </motion.div>

              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-[58%] z-20 will-change-transform"
                style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
                initial={{ x: "0%", rotateY: 0, rotateZ: 0, opacity: 1 }}
                animate={
                  curtainsParted
                    ? { x: "108%", rotateY: -34, rotateZ: 10, opacity: 0.15 }
                    : { x: "0%", rotateY: 0, rotateZ: 0, opacity: 1 }
                }
                transition={{ duration: 1.35, ease: [0.42, 0, 0.2, 1] }}
              >
                <BananaLeafCluster flip />
              </motion.div>

              {/* Native Button Trigger on Closed Leaves */}
              {!curtainsParted && (
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open Tropical Garden 3D wedding invitation"
                  className="absolute inset-0 z-30 flex flex-col items-center justify-end gap-2 pb-10 px-6 cursor-pointer"
                >
                  <span className="font-cinzel text-[10px] tracking-[0.22em] uppercase px-5 py-2 rounded-full bg-[#fffaf2]/95 border border-[#c59b48]/65 text-[#3e2b1e] shadow-lg">
                    {tgData.cta.pill}
                  </span>
                  <span className="pk-intro-action font-jost text-[10px] font-semibold tracking-[0.25em] uppercase text-[#fffaf2] bg-[#3b541d]/75 px-3 py-0.5 rounded-full">
                    {tgData.cta.sub}
                  </span>
                </button>
              )}
            </div>

            {/* PANEL 2: LORD GANESHA ON PINK LOTUS & FAMILY INVITATION */}
            <div
              className="relative h-full shrink-0 overflow-hidden"
              style={{
                width: "14.285714%",
                background:
                  "linear-gradient(180deg, #cdebfa 0%, #ebf7fd 54%, #7ca14c 100%)",
              }}
            >
              <BraidedGoldDivider />

              <div className="relative z-10 flex flex-col items-center text-center px-8 pt-[10%] text-[#3e2b1e]">
                <p className="font-cormorant italic text-xs text-[#4a3323]">
                  {tgData.panel2.blessing}
                </p>
                <p className="mt-2 font-cinzel text-xs tracking-[0.16em] font-semibold text-[#3a2619]">
                  {tgData.panel2.hosts}
                </p>
                <p className="mt-1 font-cormorant italic text-xs text-[#4a3323]">
                  {tgData.panel2.invite}
                </p>
                <h3 className="mt-2 font-cinzel text-lg tracking-[0.2em] font-semibold text-[#3a2619]">
                  {tgData.panel2.groom}
                </h3>
                <p className="mt-0.5 font-cormorant text-[10.5px] text-[#573c2a] max-w-[260px]">
                  {tgData.panel2.groomParents}
                </p>
                <span className="my-1 font-great-vibes text-2xl text-[#6e4b32]">
                  {tgData.panel2.connector}
                </span>
                <h3 className="font-cinzel text-lg tracking-[0.2em] font-semibold text-[#3a2619]">
                  {tgData.panel2.bride}
                </h3>
                <p className="mt-0.5 font-cormorant text-[10.5px] text-[#573c2a] max-w-[260px]">
                  {tgData.panel2.brideParents}
                </p>
              </div>

              {/* Pink Lotus Ganesha on Carved Golden Chowki */}
              <svg
                viewBox="0 0 200 180"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[14%] z-10 w-36 h-32"
                aria-hidden="true"
              >
                {/* Golden Chowki Pedestal */}
                <rect x="44" y="132" width="112" height="12" rx="3" fill="#b8883b" stroke="#6e4b1c" strokeWidth="1.5" />
                <rect x="52" y="144" width="10" height="22" fill="#9a6e27" />
                <rect x="138" y="144" width="10" height="22" fill="#9a6e27" />
                {/* Pink Lotus Seat */}
                <path d="M58 132 Q100 100 142 132 Z" fill="#e84a7f" />
                <path d="M46 132 Q72 110 92 132 M108 132 Q128 110 154 132" fill="#f78da7" />
                {/* Floral-Sculpted Pink Ganesha */}
                <ellipse cx="100" cy="100" rx="28" ry="26" fill="#d94f7e" />
                <circle cx="100" cy="66" r="18" fill="#e8628f" />
                <ellipse cx="78" cy="68" rx="9" ry="14" fill="#d94f7e" />
                <ellipse cx="122" cy="68" rx="9" ry="14" fill="#d94f7e" />
                <path d="M100 72 Q102 92 114 92" stroke="#b33460" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M90 48 L100 32 L110 48 Z" fill="#e4c77b" />
              </svg>

              <GardenBaseLawn />
            </div>

            {/* PANEL 3: MEHENDI (SKY BLUE + PARROT VASE + WOODEN TABLE) */}
            <div
              className="relative h-full shrink-0 overflow-hidden"
              style={{
                width: "14.285714%",
                background:
                  "linear-gradient(180deg, #cdebfa 0%, #ebf7fd 56%, #749343 100%)",
              }}
            >
              <BraidedGoldDivider />
              <EventHeadingBlock {...tgData.panel3} />

              {/* Garden Table, Pink Floral Vase, Perched Parrot & Golden Lantern */}
              <svg
                viewBox="0 0 320 180"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[10%] z-10 w-64 h-36"
                aria-hidden="true"
              >
                {/* Round Wooden Table */}
                <ellipse cx="196" cy="128" rx="56" ry="14" fill="#c99b76" stroke="#7a4f32" strokeWidth="2" />
                <rect x="190" y="140" width="12" height="32" fill="#8e5e3d" />
                {/* Golden Lantern on Table */}
                <rect x="206" y="72" width="24" height="44" rx="4" fill="#fce8aa" stroke="#b8883b" strokeWidth="2.5" />
                <path d="M204 72 L218 54 L232 72 Z" fill="#b8883b" />
                {/* Pink Vase + Roses + Perched Parrot */}
                <rect x="92" y="88" width="38" height="44" rx="8" fill="#f3b6c6" stroke="#c96b88" strokeWidth="1.5" />
                <circle cx="98" cy="76" r="14" fill="#e84a7f" />
                <circle cx="118" cy="72" r="15" fill="#f78da7" />
                <circle cx="108" cy="60" r="12" fill="#d9386b" />
                {/* Colorful Parrot */}
                <ellipse cx="114" cy="44" rx="9" ry="15" transform="rotate(-18 114 44)" fill="#2e9d5b" />
                <circle cx="110" cy="30" r="7" fill="#32a862" />
                <polygon points="103,28 96,33 104,34" fill="#e64e2e" />
              </svg>

              <GardenBaseLawn />
            </div>

            {/* PANEL 4: COCKTAIL & ENGAGEMENT (SUNSET BLUSH + GOLDEN CHANDELIERS + LANTERNS) */}
            <div
              className="relative h-full shrink-0 overflow-hidden"
              style={{
                width: "14.285714%",
                background:
                  "linear-gradient(180deg, #f8c8c4 0%, #fad5b8 54%, #fce7c8 76%, #6a8a3e 100%)",
              }}
            >
              <BraidedGoldDivider />

              {/* Hanging Ornate Golden Chandeliers (clear of heading) */}
              <svg
                viewBox="0 0 220 120"
                className="pointer-events-none absolute top-0 right-2 z-10 w-36 h-20"
                aria-hidden="true"
              >
                <line x1="125" y1="0" x2="125" y2="38" stroke="#b48535" strokeWidth="2" />
                <path d="M88 76 Q125 102 162 76" stroke="#c59b48" strokeWidth="3" fill="none" />
                <path d="M100 58 Q125 78 150 58" stroke="#e4c77b" strokeWidth="2.5" fill="none" />
                {[92, 108, 125, 142, 158].map((cx) => (
                  <circle key={cx} cx={cx} cy={cx === 125 ? 54 : 70} r="3.5" fill="#fff7d6" />
                ))}
              </svg>

              <EventHeadingBlock {...tgData.panel4} paddingTop="pt-[24%]" />

              {/* Bottom-Left Flickering Moroccan Lanterns & Candelabra */}
              <svg
                viewBox="0 0 240 160"
                className="pointer-events-none absolute left-4 bottom-[8%] z-10 w-52 h-32"
                aria-hidden="true"
              >
                <rect x="20" y="72" width="38" height="68" rx="6" fill="#fff5d4" opacity="0.8" stroke="#b8883b" strokeWidth="3" />
                <path d="M16 72 L39 46 L62 72 Z" fill="#b8883b" />
                <ellipse cx="39" cy="108" rx="5" ry="9" fill="#ffbe3b" className="tgp-flame" />
                <rect x="74" y="92" width="28" height="48" rx="4" fill="#fff5d4" opacity="0.85" stroke="#b8883b" strokeWidth="2.5" />
                <ellipse cx="88" cy="118" rx="4" ry="7" fill="#ffbe3b" className="tgp-flame" />
              </svg>

              <GardenBaseLawn />
            </div>

            {/* PANEL 5: SUNSHINE SOIREE (BRIGHT DAYTIME SKY + SUNFLOWERS + PARROT TORAN) */}
            <div
              className="relative h-full shrink-0 overflow-hidden"
              style={{
                width: "14.285714%",
                background:
                  "linear-gradient(180deg, #b8e3fa 0%, #e5f5fd 58%, #5b7c32 100%)",
              }}
            >
              <BraidedGoldDivider />

              {/* Top Hanging Bell & Parrot Torans (framed cleanly outside heading) */}
              {[6, 14, 84, 92].map((pct, i) => (
                <div
                  key={pct}
                  aria-hidden="true"
                  className="tgp-garland pointer-events-none absolute top-0 flex flex-col items-center"
                  style={{ left: `${pct}%`, animationDelay: `${i * 0.55}s` }}
                >
                  <span className="w-px h-16 bg-[#c59b48]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#369e54]" />
                  <span className="mt-0.5 w-3 h-3 rounded-t-full bg-[#d4a546]" />
                </div>
              ))}

              <EventHeadingBlock {...tgData.panel5} paddingTop="pt-[21%]" />

              {/* Marigold Basket & Tall Yellow Sunflowers */}
              <svg
                viewBox="0 0 460 150"
                className="pointer-events-none absolute bottom-[8%] inset-x-0 w-full h-32 z-10"
                aria-hidden="true"
              >
                {/* Brass Urli with Marigolds (Left) */}
                <path d="M52 108 Q84 148 116 108 Z" fill="#c59b48" />
                {[64, 78, 92, 104].map((mx, i) => (
                  <circle key={mx} cx={mx} cy={102 - (i % 2) * 8} r="9" fill={i % 2 === 0 ? "#f7c325" : "#f28c28"} />
                ))}
                {/* Tall Sunflowers (Right) */}
                {[346, 378, 408].map((sx, i) => (
                  <g key={sx}>
                    <line x1={sx} y1="145" x2={sx} y2={78 + i * 8} stroke="#4b682c" strokeWidth="3" />
                    <circle cx={sx} cy={78 + i * 8} r="15" fill="#f7c325" />
                    <circle cx={sx} cy={78 + i * 8} r="6" fill="#5e3a1e" />
                  </g>
                ))}
              </svg>

              <GardenBaseLawn />
            </div>

            {/* PANEL 6: WEDDING MANDAP (SKY-TO-SUNSET CLOUDS + CRIMSON GARLANDS + SACRED AGNI) */}
            <div
              className="relative h-full shrink-0 overflow-hidden"
              style={{
                width: "14.285714%",
                background:
                  "linear-gradient(180deg, #b8e3fa 0%, #f8d8cb 48%, #fad5b8 72%, #6a8a3e 100%)",
              }}
            >
              <BraidedGoldDivider />

              <div className="relative z-10 flex flex-col items-center text-center px-8 pt-[14%] text-[#3e2b1e]">
                <h3 className="font-great-vibes text-[44px] leading-none text-[#3a2619]">
                  {tgData.panel6.title}
                </h3>
                <p className="mt-3 font-cormorant text-[44px] leading-none font-semibold text-[#3a2619]">
                  {tgData.panel6.dayNum}
                </p>
                <p className="mt-0.5 font-cormorant italic text-lg text-[#4a3323]">
                  {tgData.panel6.monthYear}
                </p>
                <p className="mt-3 font-cormorant text-[13px] font-semibold text-[#4a3323]">
                  {tgData.panel6.timings}
                </p>
                <p className="mt-3 font-cormorant italic text-xs tracking-[0.14em] uppercase text-[#6e4b32]">
                  Venue
                </p>
                <p className="font-cormorant text-base font-semibold text-[#3a2619]">
                  {tgData.panel6.venue}
                </p>
              </div>

              {/* Carved Domed Wedding Mandap Draped in Crimson Garlands + Sacred Fire */}
              <svg
                viewBox="0 0 460 210"
                className="pointer-events-none absolute bottom-[8%] inset-x-0 w-full h-44 z-10"
                aria-hidden="true"
              >
                <path d="M120 74 Q230 16 340 74 Z" fill="#efe2ce" stroke="#c59b48" strokeWidth="2.5" />
                <rect x="116" y="74" width="228" height="12" fill="#e6d2b5" stroke="#c59b48" strokeWidth="1.5" />
                <rect x="134" y="86" width="14" height="96" fill="#efe2ce" stroke="#d6b89a" />
                <rect x="312" y="86" width="14" height="96" fill="#efe2ce" stroke="#d6b89a" />
                {/* Crimson Garland Swags */}
                {[148, 188, 228, 268, 304].map((gx) => (
                  <path key={gx} d={`M${gx - 20} 86 Q${gx} 112 ${gx + 20} 86`} fill="#a61c2b" />
                ))}
                {/* Sacred Havan Fire */}
                <rect x="208" y="166" width="44" height="14" fill="#c59b48" />
                <path d="M218 166 Q230 132 242 166 Z" fill="#f79225" className="tgp-flame" />
                <path d="M224 166 Q230 144 236 166 Z" fill="#ffe57f" className="tgp-flame" />
              </svg>

              <GardenBaseLawn />
            </div>

            {/* PANEL 7: CLOSING WARM REGARDS (PINK-PEACH-GOLD SUNSET) */}
            <div
              className="relative h-full shrink-0 overflow-hidden"
              style={{
                width: "14.285714%",
                background:
                  "linear-gradient(180deg, #f8c8c4 0%, #fad5b8 48%, #fce7c8 76%, #557432 100%)",
              }}
            >
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-9 pb-14 text-[#3e2b1e]">
                <p className="font-cormorant italic text-base leading-relaxed text-[#4a3323] max-w-[290px]">
                  {tgData.panel7.quote}
                </p>

                <h3 className="mt-5 font-great-vibes text-[40px] leading-none text-[#3a2619]">
                  {tgData.panel7.family}
                </h3>

                <p className="mt-5 font-cormorant italic text-sm text-[#573c2a]">
                  {tgData.panel7.regards}
                </p>
                <p className="mt-1 font-great-vibes text-[30px] leading-tight text-[#3a2619]">
                  {tgData.panel7.hosts}
                </p>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="mt-6 px-5 py-2 rounded-full bg-[#3e2b1e] text-[#fbf7ee] font-cinzel text-[10px] tracking-[0.2em] uppercase shadow-md hover:bg-[#2a1d14] transition cursor-pointer"
                >
                  Replay Gateway ↺
                </button>
              </div>

              <div className="tgp-butterfly pointer-events-none absolute right-[24%] bottom-[26%] z-10">
                <Butterfly className="w-7 h-7" />
              </div>

              <GardenBaseLawn />
            </div>
          </motion.div>

          {/* Compact 7-Panel Panorama Stepper & Playback Controls once curtains part */}
          {opened && (
            <div className="absolute bottom-[5px] inset-x-0 z-30 flex items-center justify-between gap-2 bg-gradient-to-t from-[#2a3f18]/80 via-[#2a3f18]/35 to-transparent px-3 pb-2.5 pt-5">
              <div className="flex gap-1">
                {([1, 2, 3, 4, 5, 6, 7] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setPanel(s);
                    }}
                    className={`w-5 h-5 rounded-full font-jost text-[10px] font-bold transition cursor-pointer ${
                      panel === s
                        ? "bg-[#e4c77b] text-[#3e2b1e]"
                        : "bg-[#fffaf2]/90 text-[#3e2b1e] border border-[#c59b48]/50"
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
                  className="px-2.5 py-1 rounded-full bg-[#3e2b1e]/85 backdrop-blur-sm text-[#fffaf2] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
                >
                  {paused ? "Play ▶" : "Pause ❚❚"}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-2.5 py-1 rounded-full bg-[#3e2b1e]/85 backdrop-blur-sm text-[#fffaf2] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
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
