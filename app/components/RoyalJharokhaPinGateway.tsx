"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import rjData from "../data/royalJharokhaCoded.json";

type SceneStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const SPARKLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${10 + ((i * 49 + 17) % 80)}%`,
  top: `${8 + ((i * 31 + 11) % 72)}%`,
  size: `${3 + (i % 4)}px`,
  delay: `${((i * 0.34) % 2.8).toFixed(2)}s`,
  duration: `${(2.3 + ((i * 0.43) % 2.0)).toFixed(2)}s`,
}));

const SCENE_DURATION_MS: Record<SceneStep, number> = {
  1: 600,
  2: 7500,
  3: 7000,
  4: 5500,
  5: 7500,
  6: 7000,
  7: 0,
};

export default function RoyalJharokhaPinGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [opened, setOpened] = useState(false);
  const [scene, setScene] = useState<SceneStep>(1);
  const [paused, setPaused] = useState(false);

  const sparkles = useMemo(() => SPARKLES, []);

  // Pause idle CSS animations when scrolled out of view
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

  // Auto-advance through Scenes 2 -> 3 -> 4 -> 5 -> 6 -> 7 once opened
  useEffect(() => {
    if (!opened || paused || scene === 7) return;
    const delay = SCENE_DURATION_MS[scene];
    const timer = setTimeout(() => {
      setScene((s) => (s < 7 ? ((s + 1) as SceneStep) : s));
    }, delay);
    return () => clearTimeout(timer);
  }, [opened, paused, scene]);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setPaused(false);
    setScene(2);
  };

  const handleReplay = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.currentTarget.blur();
    setOpened(false);
    setPaused(false);
    setScene(1);
  };

  return (
    <section
      ref={sectionRef}
      className={`w-full bg-[#f7f1e6] text-[#4a3520] border-b border-[#b98b4c]/30 ${
        !inView ? "rjp-paused" : ""
      }`}
    >
      <SectionHeader
        number="06"
        title="ROYAL JHAROKHA GATEWAY — CODED LAYERED DESIGN"
        description=""
      />

      {/* Crisp Phone-Responsive Portrait Stage (Zero <video>, 100% Layered Cutouts + Editable HTML Text) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-gradient-to-b from-[#f9f3e8] via-[#f5ecdc] to-[#efe2cd]">
        <div className="relative w-full max-w-[460px] h-[85vh] min-h-[650px] sm:rounded-2xl overflow-hidden bg-[#f7f3e9] shadow-[0_26px_60px_-20px_rgba(120,82,42,0.32)] border border-[#b98b4c]/25">
          <AnimatePresence mode="wait">
            {/* SCENE 1: WELCOME GATE — JHAROKHA ARCH + GANESHA INVOCATION */}
            {scene === 1 && (
              <motion.div
                key="rjp-scene-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.55 } }}
                className="absolute inset-0"
              >
                <motion.img
                  src="/templates/royal-jharokha-pin/img/jharokha-bg.webp"
                  alt="Sandstone jharokha arch with lanterns, rose vines, and swan lotus pond"
                  initial={{ scale: 1.04, opacity: 0.85 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Ambient Golden Dust Sparkles */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                  {sparkles.map((sp, idx) => (
                    <span
                      key={idx}
                      className="rjp-sparkle absolute block"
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

                {/* Editable Sanskrit Invocation + Gold Calligraphic Ganesha */}
                <div className="relative z-10 flex flex-col items-center text-center px-12 pt-[18%]">
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-devanagari text-sm tracking-[0.06em] text-[#a37435] font-medium"
                  >
                    {rjData.scene1.mantraTop}
                  </motion.p>

                  <motion.img
                    src="/templates/royal-jharokha-pin/img/ganesha.webp"
                    alt="Gold calligraphic Lord Ganesha with butterflies"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4 w-[52%] max-w-[195px] h-auto object-contain pointer-events-none"
                  />

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.55 }}
                    className="mt-4 font-devanagari text-[12px] leading-relaxed text-[#9e7032]"
                  >
                    {rjData.scene1.shlokaLine1}
                    <br />
                    {rjData.scene1.shlokaLine2}
                  </motion.p>
                </div>

                {/* Tap to Open Ceremony Trigger (positioned cleanly in lower cream arch above balustrade & pond) */}
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open Royal Jharokha wedding invitation"
                  className="absolute inset-0 z-20 flex flex-col items-center justify-end gap-2 pb-[27%] px-6 cursor-pointer"
                >
                  <span className="font-cinzel text-[10px] tracking-[0.2em] uppercase px-4 py-2 rounded-full bg-[#fffaf0]/95 backdrop-blur-sm border border-[#b98b4c]/55 text-[#7a5425] shadow-md">
                    Tap to Enter Ceremony
                  </span>
                  <span className="pk-intro-action font-jost text-[10px] font-semibold tracking-[0.25em] uppercase text-[#7a5425]">
                    Tap to open
                  </span>
                </button>
              </motion.div>
            )}

            {/* SCENE 2: COUPLE MONOGRAM & FORMAL FAMILY INVITATION */}
            {scene === 2 && (
              <motion.div
                key="rjp-scene-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.55 } }}
                className="absolute inset-0"
              >
                <motion.img
                  src="/templates/royal-jharokha-pin/img/scene2-bg.webp"
                  alt="Sandstone jharokha arch with twin peacocks, rose vines, and swan lotus pond"
                  initial={{ scale: 1.03 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Editable Family Invitation Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.25 }}
                  className="relative z-10 flex flex-col items-center text-center px-16 pt-[12%]"
                >
                  <img
                    src="/templates/royal-jharokha-pin/img/monogram.webp"
                    alt="Poonam & Jimil Monogram"
                    className="w-11 h-auto object-contain mb-2 pointer-events-none"
                  />
                  {rjData.scene2.blessings.map((b) => (
                    <p
                      key={b}
                      className="font-cinzel text-[9px] tracking-[0.2em] text-[#8a6838] font-semibold"
                    >
                      {b}
                    </p>
                  ))}

                  <p className="mt-3 font-cinzel text-[10px] leading-relaxed tracking-[0.12em] text-[#7a5425] whitespace-pre-line font-semibold">
                    {rjData.scene2.brideParents}
                  </p>

                  <p className="mt-2 font-cormorant text-[10px] leading-snug tracking-[0.09em] text-[#8d6b42] uppercase max-w-[230px]">
                    {rjData.scene2.inviteLine}
                  </p>

                  <h3 className="mt-2 font-great-vibes text-[40px] leading-none text-[#b98b4c]">
                    {rjData.scene2.bride}
                  </h3>
                  <span className="font-cinzel text-[9px] tracking-[0.24em] text-[#8a6838] my-0.5">
                    {rjData.scene2.connector}
                  </span>
                  <h3 className="font-great-vibes text-[40px] leading-none text-[#b98b4c]">
                    {rjData.scene2.groom}
                  </h3>

                  <p className="mt-2 font-cinzel text-[9.5px] leading-relaxed tracking-[0.1em] text-[#7a5425] whitespace-pre-line font-semibold">
                    {rjData.scene2.groomParents}
                  </p>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 3: SANGEET & COCKTAIL — MIDNIGHT NAVY BALLROOM */}
            {scene === 3 && (
              <motion.div
                key="rjp-scene-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.55 } }}
                className="absolute inset-0 bg-gradient-to-b from-[#0b162e] via-[#142547] to-[#1b3058] text-[#f5e7c8]"
              >
                {/* Crystal Fringe Chandeliers */}
                <motion.img
                  src="/templates/royal-jharokha-pin/img/sangeet-chandeliers.webp"
                  alt="Sparkling crystal chandeliers"
                  initial={{ y: -24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-0 inset-x-0 w-full h-auto object-cover pointer-events-none"
                />

                {/* Silver-Blue Fairy-Light Florals */}
                <motion.img
                  src="/templates/royal-jharokha-pin/img/sangeet-flora.webp"
                  alt="Silver-blue fairy light floral arrangements"
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 inset-x-0 w-full h-[34%] object-cover object-bottom pointer-events-none"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 26%, black 52%, black 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 26%, black 52%, black 100%)",
                  }}
                />

                {/* Twinkling Ballroom Stars */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {sparkles.map((sp, idx) => (
                    <span
                      key={idx}
                      className="rjp-sparkle absolute block"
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

                {/* Editable Sangeet Typography */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.25 }}
                  className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8 -translate-y-4"
                >
                  <h3 className="font-great-vibes text-[44px] leading-[1.05] text-[#e5c17d] drop-shadow">
                    {rjData.scene3.title}
                  </h3>
                  <p className="mt-2 font-cormorant text-[13px] leading-snug text-[#dce5f5] max-w-[270px]">
                    {rjData.scene3.subtitle}
                  </p>
                  <p className="mt-1.5 font-cormorant italic text-[13px] text-[#e5c17d]">
                    {rjData.scene3.theme}
                  </p>

                  <div className="mt-4 flex flex-col items-center">
                    <span className="font-cinzel text-[10px] tracking-[0.24em] text-[#e5c17d]">
                      {rjData.scene3.day}
                    </span>
                    <span className="font-cormorant text-[44px] leading-none font-semibold text-[#f8e6bd]">
                      {rjData.scene3.dateNum}
                    </span>
                    <span className="font-cinzel text-[10px] tracking-[0.22em] text-[#e5c17d]">
                      {rjData.scene3.monthYear}
                    </span>
                  </div>

                  <p className="mt-3 font-cormorant italic text-[14px] text-[#f5e7c8]">
                    {rjData.scene3.time}
                  </p>
                  <p className="mt-2 font-cinzel text-[10px] leading-relaxed tracking-[0.12em] text-[#dce5f5] whitespace-pre-line">
                    {rjData.scene3.venue}
                  </p>
                  <p className="mt-3 font-cinzel text-[10px] tracking-[0.16em] text-[#e5c17d]">
                    {rjData.scene3.dressCode}
                  </p>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 4: COUPLE TALE — FOLLOW ME TO TAJ MAHAL PALACE */}
            {scene === 4 && (
              <motion.div
                key="rjp-scene-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.55 } }}
                className="absolute inset-0 bg-[#f6f1e6]"
              >
                <motion.img
                  src="/templates/royal-jharokha-pin/img/taj-couple.webp"
                  alt="Bride in crimson lehenga leading toward Taj Mahal Palace Hotel Mumbai"
                  initial={{ scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 4.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.25 }}
                  className="relative z-10 flex flex-col items-center text-center px-10 pt-[14%]"
                >
                  <p className="font-cinzel text-[11px] tracking-[0.16em] text-[#6d5131] font-semibold max-w-[260px]">
                    {rjData.scene4.eyebrow}
                  </p>
                  <h3 className="mt-2 font-great-vibes text-[48px] leading-none text-[#b98b4c]">
                    {rjData.scene4.hashtag}
                  </h3>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 5: ROYAL WEDDING CEREMONY ON GIANT PINK LOTUS */}
            {scene === 5 && (
              <motion.div
                key="rjp-scene-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.55 } }}
                className="absolute inset-0 bg-[#e8eff3]"
              >
                <motion.img
                  src="/templates/royal-jharokha-pin/img/wedding-scene.webp"
                  alt="Bride and groom standing on a giant pink lotus with palace domes, peacocks, and swans"
                  initial={{ scale: 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 5.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Editable Ceremony Typography in Sky */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.2 }}
                  className="relative z-10 flex flex-col items-center text-center px-8 pt-6"
                >
                  <h3 className="font-great-vibes text-[44px] leading-none text-[#a8423f]">
                    {rjData.scene5.title}
                  </h3>
                  <p className="mt-1 font-cinzel text-[9.5px] tracking-[0.2em] text-[#3f5963] font-semibold">
                    {rjData.scene5.subtitle}
                  </p>
                  <p className="font-cormorant italic text-[13px] text-[#3f5963]">
                    {rjData.scene5.tag}
                  </p>
                  <p className="mt-1.5 font-cinzel text-[10px] tracking-[0.18em] text-[#a8423f] font-semibold">
                    {rjData.scene5.dateLine}
                  </p>
                  <p className="mt-1.5 font-cinzel text-[8.5px] leading-relaxed tracking-[0.11em] text-[#2f4550] whitespace-pre-line font-semibold">
                    {rjData.scene5.rituals}
                  </p>
                  <p className="mt-1 font-cinzel text-[8.5px] leading-snug tracking-[0.11em] text-[#3f5963] whitespace-pre-line">
                    {rjData.scene5.venue}
                  </p>
                  <p className="mt-1 font-cormorant italic text-[11.5px] text-[#a8423f] font-semibold">
                    {rjData.scene5.dressCode}
                  </p>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 6: GRAND RECEPTION — CRYSTAL BALLROOM */}
            {scene === 6 && (
              <motion.div
                key="rjp-scene-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.55 } }}
                className="absolute inset-0 bg-[#14100c] text-[#f5e5c4]"
              >
                <motion.img
                  src="/templates/royal-jharokha-pin/img/reception-bg.webp"
                  alt="Luxury dark crystal chandelier reception banquet hall"
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 5.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.25 }}
                  className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8 pt-10"
                >
                  <h3 className="font-great-vibes text-[48px] leading-none text-[#dfbc76]">
                    {rjData.scene6.title}
                  </h3>
                  <span className="font-cormorant italic text-[15px] text-[#dfbc76]/90 my-1">
                    {rjData.scene6.of}
                  </span>
                  <p className="font-great-vibes text-[34px] leading-tight text-[#f6e5c3]">
                    {rjData.scene6.couple}
                  </p>

                  <p className="mt-4 font-cinzel text-[10.5px] tracking-[0.2em] text-[#dfbc76]">
                    {rjData.scene6.dateLine}
                  </p>
                  <p className="mt-1 font-cormorant italic text-[14px] text-[#f5e5c4]">
                    {rjData.scene6.time}
                  </p>

                  <p className="mt-3 font-cinzel text-[10px] leading-relaxed tracking-[0.14em] text-[#f2e8d5] whitespace-pre-line">
                    {rjData.scene6.venue}
                  </p>
                  <p className="mt-3 font-cormorant italic text-[13px] text-[#dfbc76]">
                    {rjData.scene6.dressCode}
                  </p>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 7: CLOSING — AWAITING YOUR PRESENCE */}
            {scene === 7 && (
              <motion.div
                key="rjp-scene-7"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.55 } }}
                className="absolute inset-0 bg-[#eef3f7]"
              >
                <motion.img
                  src="/templates/royal-jharokha-pin/img/closing-bg.webp"
                  alt="Serene meadow through sandstone jharokha arch with peacocks, roses, and swans"
                  initial={{ scale: 1.04 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 4.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.2 }}
                  className="relative z-10 flex flex-col items-center text-center px-16 pt-[16%]"
                >
                  <img
                    src="/templates/royal-jharokha-pin/img/monogram.webp"
                    alt="Poonam & Jimil Monogram"
                    className="w-11 h-auto object-contain mb-3 pointer-events-none"
                  />

                  <h3 className="font-great-vibes text-[34px] leading-tight text-[#436877]">
                    {rjData.scene7.title}
                  </h3>

                  <p className="mt-3 font-cinzel text-[11px] leading-relaxed tracking-[0.16em] text-[#3a5562] whitespace-pre-line font-semibold">
                    {rjData.scene7.hosts}
                  </p>

                  <p className="mt-3 font-cormorant italic text-[13px] text-[#436877] font-semibold">
                    {rjData.scene7.note}
                  </p>

                  <p className="mt-2 font-cormorant text-[12px] leading-snug text-[#465a63] max-w-[230px]">
                    {rjData.scene7.closing}
                  </p>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="mt-5 px-5 py-2 rounded-full bg-[#3a5562] text-[#fffaf0] font-cinzel text-[10px] tracking-[0.2em] uppercase shadow-md hover:bg-[#2a414c] transition cursor-pointer"
                  >
                    Replay Gateway ↺
                  </button>
                </motion.div>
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
                      setScene(s);
                    }}
                    className={`w-5 h-5 rounded-full font-jost text-[10px] font-bold transition cursor-pointer ${
                      scene === s
                        ? "bg-[#7a5425] text-[#fffaf0]"
                        : "bg-[#fffaf0]/88 text-[#7a5425] border border-[#b98b4c]/40"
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
                  className="px-2.5 py-1 rounded-full bg-[#1b3058]/80 backdrop-blur-sm text-[#fffaf0] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
                >
                  {paused ? "Play ▶" : "Pause ❚❚"}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-2.5 py-1 rounded-full bg-[#1b3058]/80 backdrop-blur-sm text-[#fffaf0] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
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
