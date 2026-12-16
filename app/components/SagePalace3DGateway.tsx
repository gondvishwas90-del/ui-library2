"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import spData from "../data/sagePalaceCoded.json";

type SceneStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const STAGE_ASPECT = 756 / 1344; // 0.5625 exact 9:16 lock

const TIMELINE = {
  swingAt: 0.35,
  swingDuration: 1.45,
  dollyDuration: 2.55,
  revealAt: 2.4,
};

const SPARKLES = Array.from({ length: 20 }, (_, i) => ({
  left: `${8 + ((i * 47 + 13) % 84)}%`,
  top: `${6 + ((i * 31 + 9) % 72)}%`,
  size: `${2.5 + (i % 4)}px`,
  delay: `${((i * 0.31) % 2.8).toFixed(2)}s`,
  duration: `${(2.2 + ((i * 0.37) % 1.9)).toFixed(2)}s`,
}));

const SCENE_DURATION_MS: Record<SceneStep, number> = {
  1: 2400,
  2: 7500,
  3: 7500,
  4: 7000,
  5: 7000,
  6: 7500,
  7: 0,
};

function MonogramCrest({ className = "w-20 h-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 165" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="spgGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8c87a" />
          <stop offset="50%" stopColor="#c69b4b" />
          <stop offset="100%" stopColor="#9a7230" />
        </linearGradient>
      </defs>
      <path
        d="M70 12 C86 24, 114 34, 116 60 L116 124 C116 138, 102 148, 70 150 C38 148, 24 138, 24 124 L24 60 C26 34, 54 24, 70 12 Z"
        fill="#fbf7ee"
        stroke="url(#spgGoldGrad)"
        strokeWidth="2"
      />
      <path
        d="M70 19 C83 29, 107 38, 109 61 L109 121 C109 133, 97 141, 70 143 C43 141, 31 133, 31 121 L31 61 C33 38, 57 29, 70 19 Z"
        fill="none"
        stroke="#c69b4b"
        strokeWidth="0.8"
        opacity="0.6"
      />
      <text
        x="57"
        y="92"
        textAnchor="middle"
        fill="url(#spgGoldGrad)"
        style={{ fontFamily: "Georgia, serif", fontSize: "42px", fontStyle: "italic", fontWeight: 700 }}
      >
        C
      </text>
      <text
        x="82"
        y="99"
        textAnchor="middle"
        fill="url(#spgGoldGrad)"
        style={{ fontFamily: "Georgia, serif", fontSize: "42px", fontStyle: "italic", fontWeight: 700 }}
      >
        D
      </text>
      <path d="M36 126 Q48 114 55 123 Q50 132 34 134 Z" fill="#4f7c78" opacity="0.9" />
      <path d="M104 126 Q92 114 85 123 Q90 132 106 134 Z" fill="#4f7c78" opacity="0.9" />
      <circle cx="70" cy="128" r="5" fill="#d95a83" />
      <circle cx="62" cy="131" r="3.5" fill="#f2b6c6" />
      <circle cx="78" cy="131" r="3.5" fill="#f2b6c6" />
      <circle cx="70" cy="134" r="2.2" fill="#e8c87a" />
    </svg>
  );
}

function DateRow({
  day,
  date,
  month,
  year,
  accent = "#e6c67a",
  text = "#fbf7ee",
}: {
  day: string;
  date: string;
  month: string;
  year: string;
  accent?: string;
  text?: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <span
        className="font-cinzel text-[10px] tracking-[0.26em] uppercase font-semibold"
        style={{ color: accent }}
      >
        {day}
      </span>
      <div
        className="mt-1 flex items-center gap-3 font-cormorant text-[22px] leading-none font-semibold"
        style={{ color: text }}
      >
        <span>{date}</span>
        <span className="h-5 w-px opacity-75" style={{ backgroundColor: accent }} />
        <span>{month}</span>
        <span className="h-5 w-px opacity-75" style={{ backgroundColor: accent }} />
        <span>{year}</span>
      </div>
    </div>
  );
}

export default function SagePalace3DGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [inView, setInView] = useState(true);
  const [triggered, setTriggered] = useState(false);
  const [opened, setOpened] = useState(false);
  const [scene, setScene] = useState<SceneStep>(1);
  const [paused, setPaused] = useState(false);
  const [bookCoverOpen, setBookCoverOpen] = useState(false);
  const [cycle, setCycle] = useState(0);

  const sparkles = useMemo(() => SPARKLES, []);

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

  // Trigger 3D Hardcover Book Cover swing whenever entering Scene 3
  useEffect(() => {
    if (scene !== 3) {
      setBookCoverOpen(false);
      return;
    }
    const t = setTimeout(() => setBookCoverOpen(true), 680);
    return () => clearTimeout(t);
  }, [scene]);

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
      }, TIMELINE.revealAt * 1000)
    );
  };

  const handleReplay = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.currentTarget.blur();
    clearTimers();
    setOpened(false);
    setTriggered(false);
    setPaused(false);
    setBookCoverOpen(false);
    setScene(1);
    setCycle((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#e9e4d7] text-[#3a362b] border-b border-[#c69b4b]/30 ${
        !inView ? "spg-paused" : ""
      }`}
    >
      <SectionHeader
        number="07"
        title="SAGE PALACE GATEWAY — PURE 3D CODE"
        description=""
      />

      {/* Centered Portrait 3D Stage (Zero <video>, 100% HD Watercolor Layers + 3D Framer Motion) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-gradient-to-b from-[#ebe6da] via-[#e2ddd0] to-[#d9d3c4]">
        <div
          className="relative w-full max-w-[460px] h-[85vh] min-h-[650px] sm:rounded-2xl overflow-hidden isolate bg-[#6f877b] shadow-[0_26px_64px_-20px_rgba(48,58,52,0.45)] border border-[#c69b4b]/35 [container-type:size]"
          style={{ perspective: 1400, transformStyle: "preserve-3d" }}
        >
          <AnimatePresence mode="wait">
            {/* SCENE 1: WELCOME GATE — HD PALACE COURTYARD, WALKING COUPLE & 3D CARVED SAGE DOORS */}
            {scene === 1 && (
              <motion.div
                key={`spg-gate-${cycle}`}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                className="absolute inset-0 overflow-hidden [container-type:size]"
                style={{ perspective: 1400, transformStyle: "preserve-3d" }}
              >
                {/* Aspect-Locked 9:16 3D Courtyard Dolly Stage */}
                <motion.div
                  className="absolute left-1/2 top-1/2 will-change-transform"
                  style={{
                    width: `max(100cqw, calc(100cqh * ${STAGE_ASPECT}))`,
                    aspectRatio: `${STAGE_ASPECT} / 1`,
                    x: "-50%",
                    y: "-50%",
                    transformOrigin: "50.0% 62.0%",
                    perspective: 1400,
                    perspectiveOrigin: "50.0% 62.0%",
                    transformStyle: "preserve-3d",
                  }}
                  initial={{ scale: 1, opacity: 1 }}
                  animate={
                    triggered
                      ? { scale: [1, 1.12, 3.6], opacity: [1, 1, 0] }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{
                    duration: triggered ? TIMELINE.dollyDuration : 0.4,
                    times: triggered ? [0, 0.42, 1] : undefined,
                    ease: [0.42, 0, 0.2, 1],
                  }}
                >
                  {/* 1. Luminous Golden Threshold Glow Behind Open Palace Archway */}
                  <div
                    className="absolute"
                    style={{
                      left: "40.6%",
                      top: "54.0%",
                      width: "19.0%",
                      height: "15.5%",
                      background:
                        "radial-gradient(ellipse at 50% 60%, #fffaf0 0%, #f3da9f 55%, #b98b4c 100%)",
                    }}
                  />

                  {/* 2. Left Carved Sage Jali Door (swings inward +86deg in 3D) */}
                  <motion.img
                    src="/templates/sage-palace-pin/img/door-left.webp"
                    alt=""
                    className="absolute max-w-none will-change-transform"
                    style={{
                      left: "40.873%",
                      top: "54.167%",
                      width: "9.127%",
                      height: "15.179%",
                      transformOrigin: "left center",
                      backfaceVisibility: "hidden",
                    }}
                    initial={{ rotateY: 0, opacity: 1 }}
                    animate={
                      triggered
                        ? { rotateY: 86, opacity: 0.78 }
                        : { rotateY: 0, opacity: 1 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.swingAt : 0,
                      duration: triggered ? TIMELINE.swingDuration : 0,
                      ease: [0.55, 0.05, 0.22, 1],
                    }}
                  />

                  {/* 3. Right Carved Sage Jali Door (swings inward -86deg in 3D) */}
                  <motion.img
                    src="/templates/sage-palace-pin/img/door-right.webp"
                    alt=""
                    className="absolute max-w-none will-change-transform"
                    style={{
                      left: "50.000%",
                      top: "54.167%",
                      width: "9.259%",
                      height: "15.179%",
                      transformOrigin: "right center",
                      backfaceVisibility: "hidden",
                    }}
                    initial={{ rotateY: 0, opacity: 1 }}
                    animate={
                      triggered
                        ? { rotateY: -86, opacity: 0.78 }
                        : { rotateY: 0, opacity: 1 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.swingAt : 0,
                      duration: triggered ? TIMELINE.swingDuration : 0,
                      ease: [0.55, 0.05, 0.22, 1],
                    }}
                  />

                  {/* 4. Center Seam Golden Light Burst */}
                  <motion.div
                    aria-hidden="true"
                    className="absolute w-[0.8%] -translate-x-1/2 rounded-full bg-[#fff8dc] blur-[2px]"
                    style={{
                      left: "50.0%",
                      top: "54.2%",
                      height: "15.1%",
                      transformOrigin: "center center",
                    }}
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={
                      triggered
                        ? { opacity: [0, 1, 0], scaleY: [0, 1, 1] }
                        : { opacity: 0, scaleY: 0 }
                    }
                    transition={{ duration: 0.95, ease: "easeOut" }}
                  />

                  {/* 5. Outer Rajasthani Haveli Courtyard, Elephants & Crimson Carpet (punched doorway) */}
                  <img
                    src="/templates/sage-palace-pin/img/courtyard-gate.webp"
                    alt="Rajasthani palace courtyard with caparisoned elephants and crimson carpet"
                    className="absolute inset-0 w-full h-full will-change-transform"
                    style={{ transform: "translateZ(0)" }}
                  />

                  {/* 6. Floating 'CD' Peacock Crest in Upper Sage Sky */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={
                      triggered
                        ? { opacity: 0, y: -14, scale: 0.92 }
                        : { opacity: 1, y: 0, scale: 1 }
                    }
                    transition={{ duration: 0.65 }}
                    className="pointer-events-none absolute top-[11.2%] inset-x-0 flex flex-col items-center text-center"
                  >
                    <span className="font-great-vibes text-[20px] leading-none text-[#fbf7ee] drop-shadow-[0_1px_6px_rgba(32,48,40,0.55)] mb-0.5">
                      {spData.monogram.couple}
                    </span>
                    <MonogramCrest className="w-[15%] h-auto drop-shadow-md" />
                  </motion.div>

                  {/* 7. Hand-Painted Bride & Groom Walking Up the Crimson Carpet */}
                  <motion.img
                    src="/templates/sage-palace-pin/img/couple-walk.webp"
                    alt="Bride and groom walking hand-in-hand toward the palace gate"
                    className="pointer-events-none absolute left-1/2 bottom-[11.5%] w-[26%] h-auto will-change-transform drop-shadow-[0_10px_14px_rgba(36,12,14,0.35)]"
                    style={{ x: "-50%", transformOrigin: "50% 80%" }}
                    initial={{ y: "0%", scale: 1, opacity: 1 }}
                    animate={
                      triggered
                        ? { y: "-38%", scale: 0.56, opacity: [1, 1, 0] }
                        : { y: "0%", scale: 1, opacity: 1 }
                    }
                    transition={{
                      duration: triggered ? 1.45 : 0.3,
                      times: triggered ? [0, 0.72, 1] : undefined,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </motion.div>

                {/* Native Button Trigger */}
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open Sage Palace 3D wedding invitation"
                  className={`absolute inset-0 z-30 flex flex-col items-center justify-end gap-2 pb-6 px-6 cursor-pointer transition-opacity duration-400 ${
                    triggered ? "opacity-0 pointer-events-none" : "opacity-100"
                  }`}
                >
                  <span className="font-cinzel text-[10px] tracking-[0.22em] uppercase px-5 py-2 rounded-full bg-[#fbf7ee]/95 border border-[#c69b4b]/65 text-[#6d3236] shadow-lg">
                    {spData.scene1.ctaPill}
                  </span>
                  <span className="pk-intro-action font-jost text-[10px] font-semibold tracking-[0.25em] uppercase text-[#fbf7ee] bg-[#6d2025]/70 backdrop-blur-[2px] px-3 py-0.5 rounded-full">
                    {spData.scene1.ctaSub}
                  </span>
                </button>
              </motion.div>
            )}

            {/* SCENE 2: SAVE THE DATE & FORMAL FAMILY INVITATION (SAGE JALI CARD) */}
            {scene === 2 && (
              <motion.div
                key="spg-scene-2"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 text-[#fbf7ee]"
              >
                <img
                  src="/templates/sage-palace-pin/img/sage-card-bg.webp"
                  alt="Sage green Mughal jali card with amber lanterns and pink bougainvillea"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {sparkles.map((sp, idx) => (
                    <span
                      key={idx}
                      className="spg-sparkle absolute block"
                      style={{
                        left: sp.left,
                        top: sp.top,
                        width: sp.size,
                        height: sp.size,
                        animationDelay: sp.delay,
                        animationDuration: sp.duration,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-10 pb-10 pt-10">
                  {spData.scene2.mantras.map((m) => (
                    <p
                      key={m}
                      className="font-cormorant italic text-[11px] tracking-[0.08em] text-[#f5e7c9]"
                    >
                      {m}
                    </p>
                  ))}

                  <MonogramCrest className="w-[70px] h-[82px] mt-1.5 drop-shadow" />

                  <p className="mt-2 font-cormorant italic text-[11.5px] leading-snug text-[#f6efe2]/95 max-w-[270px]">
                    {spData.scene2.familyInvite}
                  </p>

                  <h3 className="mt-2 font-great-vibes text-[38px] leading-none text-[#fbf7ee] drop-shadow-[0_1px_4px_rgba(32,48,40,0.4)]">
                    {spData.scene2.bride}
                  </h3>
                  <p className="mt-1 font-cormorant italic text-[10px] leading-tight text-[#efe3cc] whitespace-pre-line">
                    {spData.scene2.brideLineage}
                  </p>

                  <span className="my-1 font-cormorant italic text-sm text-[#e6c67a]">
                    {spData.scene2.connector}
                  </span>

                  <h3 className="font-great-vibes text-[38px] leading-none text-[#fbf7ee] drop-shadow-[0_1px_4px_rgba(32,48,40,0.4)]">
                    {spData.scene2.groom}
                  </h3>
                  <p className="mt-1 font-cormorant italic text-[10px] leading-tight text-[#efe3cc] whitespace-pre-line">
                    {spData.scene2.groomLineage}
                  </p>

                  <div className="mt-3 pt-2 border-t border-[#e6c67a]/40 w-52">
                    <p className="font-cinzel text-[10.5px] tracking-[0.14em] text-[#f8e7bf] font-semibold">
                      {spData.scene2.dates}
                    </p>
                    <p className="mt-1 font-cormorant italic text-[11px] text-[#f6efe2]/95">
                      {spData.scene2.venue}
                    </p>
                    <p className="mt-0.5 font-cormorant italic text-[11px] text-[#e6c67a]">
                      {spData.scene2.hashtag}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 3: 3D ROYAL HARDCOVER BOOK COVER SWING -> HALDI & CARNIVAL */}
            {scene === 3 && (
              <motion.div
                key="spg-scene-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ rotateY: -78, opacity: 0, transition: { duration: 0.55 } }}
                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                className="absolute inset-0 text-[#5e3828]"
              >
                {/* Haldi & Carnival Watercolor Page Underneath */}
                <img
                  src="/templates/sage-palace-pin/img/haldi-carnival.webp"
                  alt="Rajasthani Haldi Carnival terrace with pushcarts, palms, and colorful toran"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                <div className="relative z-10 flex flex-col items-center text-center px-9 pt-[22%]">
                  <h3 className="font-cinzel-decorative text-lg leading-snug tracking-[0.06em] text-[#9e5818] font-bold">
                    {spData.scene3.title}
                  </h3>
                  <div className="mt-3">
                    <DateRow
                      day={spData.scene3.day}
                      date={spData.scene3.date}
                      month={spData.scene3.month}
                      year={spData.scene3.year}
                      accent="#a66b28"
                      text="#4f2c1d"
                    />
                  </div>
                  <p className="mt-3 font-cormorant italic text-sm leading-relaxed text-[#5e3828] whitespace-pre-line font-semibold">
                    {spData.scene3.timings}
                  </p>
                  <p className="mt-2 font-cinzel text-[10px] tracking-[0.22em] uppercase text-[#9e5818] font-semibold">
                    Venue
                  </p>
                  <p className="font-cormorant text-base font-semibold text-[#4f2c1d]">
                    {spData.scene3.venue}
                  </p>
                </div>

                {/* Swinging 3D Embossed Gold Marbled Hardcover Book Cover */}
                <motion.div
                  className="pointer-events-none absolute inset-0 z-20 will-change-transform flex flex-col items-center justify-center text-center px-8 shadow-[18px_0_40px_rgba(40,28,16,0.38)]"
                  style={{
                    transformOrigin: "left center",
                    backfaceVisibility: "hidden",
                  }}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: bookCoverOpen ? -168 : 0 }}
                  transition={{ duration: 1.4, ease: [0.45, 0.05, 0.25, 1] }}
                >
                  <img
                    src="/templates/sage-palace-pin/img/book-cover.webp"
                    alt="Antique marbled parchment book cover with embossed gold Mughal scrollwork"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="font-great-vibes text-[54px] leading-none text-[#a87a2e] drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]">
                      {spData.scene3.bookTitleBride}
                    </span>
                    <span className="my-2 font-cormorant italic text-2xl text-[#8f6524]">
                      {spData.scene3.bookConnector}
                    </span>
                    <span className="font-great-vibes text-[54px] leading-none text-[#a87a2e] drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]">
                      {spData.scene3.bookTitleGroom}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 4: 3D PAGE TURN -> BANDOLI & SANGEET (MIDNIGHT DISCO) */}
            {scene === 4 && (
              <motion.div
                key="spg-scene-4"
                initial={{ rotateY: 72, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -78, opacity: 0, transition: { duration: 0.55 } }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                className="absolute inset-0 text-[#fbf7ee]"
              >
                <img
                  src="/templates/sage-palace-pin/img/sangeet-disco.webp"
                  alt="Midnight indigo Sangeet scene with crystal disco balls and fairy-light florals"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {sparkles.map((sp, idx) => (
                    <span
                      key={idx}
                      className="spg-sparkle absolute block"
                      style={{
                        left: sp.left,
                        top: sp.top,
                        width: sp.size,
                        height: sp.size,
                        animationDelay: sp.delay,
                        animationDuration: sp.duration,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8 pb-6 pt-12">
                  <h3 className="font-cinzel-decorative text-2xl tracking-[0.06em] text-[#e6c67a] font-bold">
                    {spData.scene4.title}
                  </h3>
                  <div className="mt-4">
                    <DateRow
                      day={spData.scene4.day}
                      date={spData.scene4.date}
                      month={spData.scene4.month}
                      year={spData.scene4.year}
                    />
                  </div>
                  <p className="mt-4 font-cormorant italic text-[13.5px] leading-relaxed text-[#dce5f5] whitespace-pre-line">
                    {spData.scene4.timings}
                  </p>
                  <p className="mt-3 font-cinzel text-[10px] tracking-[0.22em] uppercase text-[#e6c67a]">
                    Venue
                  </p>
                  <p className="font-cormorant text-lg font-semibold text-[#fbf7ee]">
                    {spData.scene4.venue}
                  </p>
                </div>
              </motion.div>
            )}

            {/* SCENE 5: 3D PAGE TURN -> SAJJAN GOTH & BARAAT SWAGAT */}
            {scene === 5 && (
              <motion.div
                key="spg-scene-5"
                initial={{ rotateY: 72, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -78, opacity: 0, transition: { duration: 0.55 } }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                className="absolute inset-0 text-[#5c2b2e]"
              >
                <img
                  src="/templates/sage-palace-pin/img/sajjan-baraat.webp"
                  alt="Rajasthani Baraat royal elephant and horse procession before marble chhatri gate"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                <div className="relative z-10 flex flex-col items-center text-center px-8 pt-12">
                  <DateRow
                    day={spData.scene5.day}
                    date={spData.scene5.date}
                    month={spData.scene5.month}
                    year={spData.scene5.year}
                    accent="#b37328"
                    text="#5c2b2e"
                  />

                  <div className="mt-4 w-full max-w-[290px] rounded-2xl border border-[#c69b4b]/45 bg-[#fffaf2]/82 backdrop-blur-[2px] px-4 py-2.5 shadow-sm">
                    <h3 className="font-cinzel-decorative text-base tracking-[0.06em] text-[#a35c1a] font-bold">
                      {spData.scene5.sajjanTitle}
                    </h3>
                    <p className="mt-0.5 font-cormorant italic text-[13px] text-[#5c2b2e] font-semibold">
                      {spData.scene5.sajjanSub}
                    </p>
                  </div>

                  <div className="mt-2.5 w-full max-w-[290px] rounded-2xl border border-[#c69b4b]/45 bg-[#fffaf2]/82 backdrop-blur-[2px] px-4 py-2.5 shadow-sm">
                    <h3 className="font-cinzel-decorative text-base tracking-[0.06em] text-[#a35c1a] font-bold">
                      {spData.scene5.baraatTitle}
                    </h3>
                    <p className="mt-0.5 font-cormorant italic text-[13px] text-[#5c2b2e] font-semibold">
                      {spData.scene5.baraatSub}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 6: 3D PAGE TURN -> SAATH PHERE & RECEPTION MANDAP */}
            {scene === 6 && (
              <motion.div
                key="spg-scene-6"
                initial={{ rotateY: 72, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -78, opacity: 0, transition: { duration: 0.55 } }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                className="absolute inset-0 text-[#4a2030]"
              >
                <img
                  src="/templates/sage-palace-pin/img/pheras-reception.webp"
                  alt="Sunset floral marble wedding mandap with sacred havan fire and candlelit aisle"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                <div className="relative z-10 flex flex-col items-center text-center px-7 pt-9">
                  <div className="rounded-2xl bg-[#381828]/48 backdrop-blur-[3px] px-5 py-4 border border-[#f2d0a0]/35 shadow-lg">
                    <h3 className="font-cinzel-decorative text-lg tracking-[0.06em] text-[#fff4d8] font-bold">
                      {spData.scene6.pherasTitle}
                    </h3>
                    <div className="mt-2">
                      <DateRow
                        day={spData.scene6.day}
                        date={spData.scene6.date}
                        month={spData.scene6.month}
                        year={spData.scene6.year}
                        accent="#f2cf88"
                        text="#fffaf2"
                      />
                    </div>
                    <p className="mt-2 font-cormorant italic text-[13px] text-[#fff6ea] font-semibold">
                      {spData.scene6.pherasTimings}
                    </p>

                    <div className="my-2.5 mx-auto w-36 h-px bg-[#f2cf88]/50" />

                    <h3 className="font-cinzel-decorative text-lg tracking-[0.08em] text-[#f2cf88] font-bold">
                      {spData.scene6.receptionTitle}
                    </h3>
                    <p className="mt-1 font-cormorant italic text-[13px] text-[#fff6ea]">
                      {spData.scene6.receptionTimings}
                    </p>
                    <p className="mt-1 font-cinzel text-[9.5px] tracking-[0.2em] uppercase text-[#f2cf88]">
                      Venue · {spData.scene6.venue}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 7: CLOSING — STARRY HERITAGE RESORT POOL, BLESSINGS & RSVP */}
            {scene === 7 && (
              <motion.div
                key="spg-scene-7"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 text-[#fbf7ee]"
              >
                <img
                  src="/templates/sage-palace-pin/img/closing-resort.webp"
                  alt="Starlit Rajasthani heritage palace resort illuminated beside reflective swimming pool"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {sparkles.map((sp, idx) => (
                    <span
                      key={idx}
                      className="spg-sparkle absolute block"
                      style={{
                        left: sp.left,
                        top: sp.top,
                        width: sp.size,
                        height: sp.size,
                        animationDelay: sp.delay,
                        animationDuration: sp.duration,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 flex flex-col items-center text-center px-6 pt-8">
                  <h4 className="font-great-vibes text-[30px] leading-none text-[#e6c67a]">
                    {spData.scene7.blessingsTitle}
                  </h4>
                  <p className="mt-1 font-cormorant italic text-[11px] leading-snug text-[#eef2fb] whitespace-pre-line">
                    {spData.scene7.blessingsNames}
                  </p>

                  <h4 className="mt-3 font-great-vibes text-[28px] leading-none text-[#e6c67a]">
                    {spData.scene7.sidesTitle}
                  </h4>
                  <p className="mt-1 font-cormorant italic text-[10.5px] leading-snug text-[#dce5f5] whitespace-pre-line">
                    {spData.scene7.sidesBody}
                  </p>

                  <h4 className="mt-3 font-great-vibes text-[28px] leading-none text-[#e6c67a]">
                    {spData.scene7.rsvpTitle}
                  </h4>
                  <p className="mt-1 font-cormorant text-[10.5px] leading-snug text-[#fbf7ee] whitespace-pre-line">
                    {spData.scene7.rsvpList}
                  </p>

                  <p className="mt-2.5 font-cinzel text-[9.5px] tracking-[0.14em] uppercase text-[#e6c67a]">
                    {spData.scene7.venue}
                  </p>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="mt-3.5 px-5 py-2 rounded-full bg-[#fbf7ee] text-[#1c284d] font-cinzel text-[10px] tracking-[0.2em] uppercase shadow-md hover:bg-white transition cursor-pointer"
                  >
                    Replay Gateway ↺
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact 7-Scene Stepper & Playback Controls once opened */}
          {opened && (
            <div className="absolute bottom-3 inset-x-3 z-30 flex items-center justify-between gap-2">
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
                        ? "bg-[#c69b4b] text-[#121a35]"
                        : "bg-[#fbf7ee]/92 text-[#3a362b] border border-[#c69b4b]/50"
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
                  className="px-2.5 py-1 rounded-full bg-[#1a243d]/85 backdrop-blur-sm text-[#fbf7ee] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
                >
                  {paused ? "Play ▶" : "Pause ❚❚"}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-2.5 py-1 rounded-full bg-[#1a243d]/85 backdrop-blur-sm text-[#fbf7ee] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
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
