"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./royal-emerald.css";
import {
  ROYAL_EMERALD_DATA,
  type RoyalEmeraldConfig,
} from "./royalEmeraldData";
import {
  ChevronDownSvg,
  FullScallopedCartoucheSvg,
  HeartIconSvg,
  MughalOgeeArchCrest,
  VerticalVinePillar,
} from "./RoyalEmeraldSvg";

interface RoyalEmeraldIntroProps {
  config?: RoyalEmeraldConfig;
}

export default function RoyalEmeraldIntro({
  config = ROYAL_EMERALD_DATA,
}: RoyalEmeraldIntroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const scenes = config.scenes;
  const current = scenes[activeIndex] ?? scenes[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView || reduced) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % scenes.length);
    }, current.durationMs);
    return () => clearTimeout(timer);
  }, [activeIndex, current.durationMs, inView, playing, reduced, scenes.length]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + scenes.length) % scenes.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % scenes.length);
  const handleReplay = () => {
    setActiveIndex(2); // Start on Wax Seal Gate -> tap or auto-play into Couple Hero
    setPlaying(true);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Royal Emerald Wedding Introduction"
      className="re-root w-full bg-[#efe5d8] text-[#20372e]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-0 py-0 sm:px-6 sm:py-8">
        {/* Exact 9:16 Stage Container matching Section 01–05 */}
        <div className="re-linen-surface relative aspect-[9/16] w-full max-w-[440px] sm:h-[min(85vh,782px)] sm:w-auto overflow-hidden shadow-[0_28px_80px_rgba(32,55,46,0.22)] [container-type:inline-size] sm:rounded-2xl sm:border sm:border-[#a98d52]/45">
          <div
            aria-hidden="true"
            className="re-cross-overlay pointer-events-none absolute inset-0 z-0"
          />

          <AnimatePresence mode="sync">
            {/* SCENE 1: COUPLE HERO CARTOUCHE */}
            {current.kind === "couple-cartouche" && (
              <motion.div
                key="couple-cartouche"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <FullScallopedCartoucheSvg className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

                <div className="re-opening-shadow relative z-20 -mt-[8cqw] flex w-full flex-col items-center px-[16%] text-center">
                  <HeartIconSvg
                    className="mb-[2.4cqw] h-[5.6cqw] w-[5.6cqw]"
                    color="#2F4A3D"
                  />

                  <p className="re-font-dancing mb-[2cqw] text-[6.2cqw] leading-[1.2] text-[#2F4A3D]">
                    {config.hero.eyebrow}
                  </p>

                  <div className="mb-[2.8cqw] flex items-center justify-center gap-[2.4cqw]">
                    <span className="h-px w-[14cqw] bg-[#2f4a3d]/35" />
                    <HeartIconSvg className="h-[2.4cqw] w-[2.4cqw]" color="#2F4A3D" />
                    <span className="h-px w-[14cqw] bg-[#2f4a3d]/35" />
                  </div>

                  <h1 className="re-font-allura text-[15.5cqw] font-normal leading-[0.95] text-[#20372E]">
                    {config.hero.groomName}
                  </h1>
                  <p className="re-font-playfair italic mt-[0.8cqw] text-[3.4cqw] leading-snug text-[#36594b]/85">
                    {config.hero.groomSubtext}
                  </p>

                  <p className="re-font-allura my-[1.8cqw] text-[7.5cqw] leading-none text-[#2F4A3D]/85">
                    &amp;
                  </p>

                  <p className="re-font-allura text-[15.5cqw] font-normal leading-[0.95] text-[#20372E]">
                    {config.hero.brideName}
                  </p>
                  <p className="re-font-playfair italic mt-[0.8cqw] text-[3.4cqw] leading-snug text-[#36594b]/85">
                    {config.hero.brideSubtext}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(1)}
                  className="re-scroll-bob absolute bottom-[22cqw] z-20 flex cursor-pointer flex-col items-center gap-[0.6cqw] text-[#2F4A3D] transition hover:opacity-75"
                >
                  <span className="re-font-lora text-[3.1cqw] font-bold uppercase tracking-[0.16em]">
                    {config.hero.scrollLabel}
                  </span>
                  <ChevronDownSvg className="h-[5.8cqw] w-[5.8cqw]" color="#2F4A3D" />
                </button>
              </motion.div>
            )}

            {/* SCENE 2: MUGHAL ARCH WEDDING WELCOME MESSAGE */}
            {current.kind === "welcome-arch" && (
              <motion.div
                key="welcome-arch"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <VerticalVinePillar
                  side="left"
                  className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 h-full w-[13%]"
                />
                <VerticalVinePillar
                  side="right"
                  className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 h-full w-[13%]"
                />

                <div className="pointer-events-none absolute inset-x-0 top-0 z-15">
                  <MughalOgeeArchCrest className="h-auto w-full" />
                </div>

                <div className="relative z-20 mt-[14cqw] flex w-full flex-col items-center px-[17%] text-center">
                  <div className="mb-[5cqw] flex items-center justify-center gap-[2.8cqw]">
                    <span className="re-gold-line-left h-px w-[16cqw]" />
                    <HeartIconSvg className="h-[3.2cqw] w-[3.2cqw]" color="#A98D52" />
                    <span className="re-gold-line-right h-px w-[16cqw]" />
                  </div>

                  <p className="re-font-cormorant re-welcome-shadow italic whitespace-pre-line text-[5.4cqw] leading-[1.52] text-[#2F4A3D]">
                    {config.welcomeArch.messageBeforeNames}{" "}
                    {config.welcomeArch.coupleDisplay}{" "}
                    {config.welcomeArch.messageAfterNames}{" "}
                    <HeartIconSvg
                      className="inline-block h-[4.2cqw] w-[4.2cqw] align-middle"
                      color="#2F4A3D"
                    />
                  </p>

                  <div className="mt-[5.5cqw] flex items-center justify-center gap-[2.8cqw]">
                    <span className="re-gold-line-left h-px w-[16cqw]" />
                    <HeartIconSvg className="h-[3.2cqw] w-[3.2cqw]" color="#A98D52" />
                    <span className="re-gold-line-right h-px w-[16cqw]" />
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 3: TAP TO OPEN EMERALD WAX SEAL GATE */}
            {current.kind === "wax-seal-gate" && (
              <motion.div
                key="wax-seal-gate"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="re-cloth-surface absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col gap-[1.8cqw] opacity-90"
                >
                  <div className="h-[1.2cqw] w-full bg-gradient-to-b from-[#E5CF9F] via-[#B4904C] to-[#6B5021] shadow-md" />
                  <div className="h-[1cqw] w-full bg-gradient-to-b from-[#DFC793] via-[#A98643] to-[#5F461B] shadow-md" />
                </div>

                <svg
                  viewBox="0 0 260 200"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none mb-[1cqw] h-[30cqw] w-auto opacity-95"
                >
                  <path
                    d="M130 165 C90 120, 45 75, 58 55 C72 35, 110 85, 130 165 Z"
                    stroke="#D9BE85"
                    strokeWidth="8"
                  />
                  <path
                    d="M130 165 C170 120, 215 75, 202 55 C188 35, 150 85, 130 165 Z"
                    stroke="#D9BE85"
                    strokeWidth="8"
                  />
                  {[
                    [95, 48],
                    [118, 28],
                    [145, 36],
                    [172, 50],
                    [130, 62],
                  ].map(([cx, cy], idx) => (
                    <g key={idx} transform={`translate(${cx} ${cy})`}>
                      <line
                        x1="0"
                        y1="0"
                        x2={130 - cx}
                        y2={155 - cy}
                        stroke="#BFA56D"
                        strokeWidth="1.3"
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="8"
                        fill="#FAF2E1"
                        stroke="#CBB07A"
                        strokeWidth="1"
                      />
                      <circle cx="0" cy="0" r="3" fill="#B58E43" />
                    </g>
                  ))}
                </svg>

                <motion.button
                  type="button"
                  whileHover={reduced ? undefined : { scale: 1.04 }}
                  whileTap={reduced ? undefined : { scale: 0.96 }}
                  onClick={() => setActiveIndex(0)}
                  className="group relative -mt-[5cqw] flex h-[38cqw] w-[38cqw] cursor-pointer flex-col items-center justify-center rounded-full border-[4px] border-[#F0D9A3] bg-[radial-gradient(circle_at_35%_30%,#F5E2B2_0%,#C9A255_55%,#8B6926_100%)] shadow-[0_18px_40px_rgba(12,24,18,0.55),inset_0_2px_6px_rgba(255,250,235,0.65)] transition"
                >
                  <span className="pointer-events-none absolute inset-[2.2cqw] rounded-full border border-[#6E501A]/45" />
                  <span className="re-font-cormorant italic text-[7cqw] font-semibold leading-tight text-[#4D360E] drop-shadow-[0_1px_0_rgba(255,248,225,0.7)]">
                    Tap to
                    <br />
                    Open
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Bottom HUD Controls (exact match to Hero Sections 01–05) */}
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#192c24]/82 via-[#192c24]/38 to-transparent px-4 pb-3.5 pt-10 text-white">
            <div className="mb-2 flex items-center justify-center gap-1.5">
              {scenes.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Jump to ${scene.label}`}
                  title={scene.label}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-5 bg-[#e4cfa3]"
                      : "w-1.5 bg-white/45 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="cursor-pointer rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs transition hover:bg-black/55"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause story" : "Play story"}
                  className="cursor-pointer rounded-full border border-[#e4cfa3]/65 bg-[#2f4a3d]/70 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#faf3e6] backdrop-blur-xs transition hover:bg-[#2f4a3d]"
                >
                  {playing ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="cursor-pointer rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs transition hover:bg-black/55"
                >
                  →
                </button>
              </div>

              <button
                type="button"
                onClick={handleReplay}
                className="cursor-pointer rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white/95 backdrop-blur-xs transition hover:bg-black/55"
              >
                Replay ↺
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
