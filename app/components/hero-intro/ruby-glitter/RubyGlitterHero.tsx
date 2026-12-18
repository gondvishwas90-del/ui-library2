"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./ruby-glitter.css";
import { RUBY_GLITTER_DATA, type RubyGlitterConfig } from "./rubyGlitterData";
import RubyGlitterCanvas from "./RubyGlitterCanvas";
import RubySpotlightStage from "./RubySpotlightStage";
import RubyLaceEnvelopeCard from "./RubyLaceEnvelopeCard";

interface RubyGlitterHeroProps {
  config?: RubyGlitterConfig;
}

export default function RubyGlitterHero({
  config = RUBY_GLITTER_DATA,
}: RubyGlitterHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [dispersing, setDispersing] = useState(false);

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

  // Trigger glitter dispersal shortly before transitioning from Scene 1 -> Scene 2
  useEffect(() => {
    if (current.kind !== "glitter-gate") {
      setDispersing(false);
      return;
    }
    if (!playing || !inView || reduced) return;
    const gustTimer = setTimeout(() => setDispersing(true), 3600);
    return () => clearTimeout(gustTimer);
  }, [activeIndex, current.kind, inView, playing, reduced]);

  // Auto-advance chapters when playing & in view
  useEffect(() => {
    if (!playing || !inView || reduced) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % scenes.length);
    }, current.durationMs);
    return () => clearTimeout(timer);
  }, [activeIndex, current.durationMs, inView, playing, reduced, scenes.length]);

  const triggerGlitterReveal = () => {
    if (dispersing) return;
    setDispersing(true);
  };

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + scenes.length) % scenes.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % scenes.length);
  const handleReplay = () => {
    setDispersing(false);
    setActiveIndex(0);
    setPlaying(true);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="The Ruby Hour Wedding Introduction"
      className={`rh-root w-full bg-[#24050b] text-[#f7eee6] ${
        !inView || !playing ? "rh-paused" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-0 py-0 sm:px-6 sm:py-8">
        {/* Exact 9:16 Stage Container matching Hero Sections 01–06 */}
        <div className="relative aspect-[9/16] w-full max-w-[440px] sm:h-[min(85vh,782px)] sm:w-auto overflow-hidden bg-[#120104] shadow-[0_28px_80px_rgba(12,1,4,0.45)] [container-type:inline-size] sm:rounded-2xl sm:border sm:border-[#d9b47c]/35">
          <AnimatePresence mode="sync">
            {/* SCENE 1: INTERACTIVE RUBY GLITTER GATE */}
            {current.kind === "glitter-gate" && (
              <motion.div
                key="glitter-gate"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: "easeInOut" }}
                className="absolute inset-0 cursor-pointer"
                onClick={triggerGlitterReveal}
              >
                <RubyGlitterCanvas
                  dispersing={dispersing}
                  onDispersed={() => {
                    if (activeIndex === 0) setActiveIndex(1);
                  }}
                />

                <motion.div
                  animate={{ opacity: dispersing ? 0 : 1 }}
                  transition={{ duration: 0.45 }}
                  className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between px-[8%] pb-[20cqw] pt-[12cqw] text-center"
                >
                  <div>
                    <p className="rh-font-serif italic text-[4.8cqw] leading-snug text-[#f7eee6] drop-shadow-[0_2px_14px_rgba(20,0,4,0.9)]">
                      {config.gate.topHint}
                    </p>
                    <p className="rh-font-disp mt-[2.2cqw] text-[3.1cqw] tracking-[0.5em] text-[#f3dcae]">
                      {config.gate.monogram}
                    </p>
                  </div>

                  <div className="flex flex-col items-center">
                    <h2
                      className="rh-font-script text-[18cqw] leading-[0.86] text-[#fff7ef]"
                      style={{
                        textShadow:
                          "0 0 18px rgba(255,190,160,0.5), 0 4px 30px rgba(30,0,6,0.9)",
                      }}
                    >
                      {config.gate.headline}
                    </h2>
                    <p className="rh-font-serif italic mt-[1.5cqw] text-[4.2cqw] text-[#f7eee6] drop-shadow-[0_2px_12px_rgba(20,0,4,0.95)]">
                      {config.gate.subHint}
                    </p>

                    <div className="mt-[4cqw] h-[3px] w-[36cqw] overflow-hidden rounded-full bg-[#fff0e6]/20">
                      <motion.div
                        animate={{ width: dispersing ? "100%" : "22%" }}
                        transition={{ duration: 0.7 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#d9b47c] to-[#fff3dc]"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerGlitterReveal();
                      }}
                      className="pointer-events-auto mt-[3.5cqw] inline-flex cursor-pointer items-center gap-[1.8cqw] rounded-full border border-[#f3dcae]/55 bg-[#1a0207]/60 px-[4.5cqw] py-[2cqw] rh-font-sans text-[3.1cqw] font-medium tracking-[0.03em] text-[#fff4ea] backdrop-blur-xs transition hover:border-[#f3dcae] hover:bg-[#2c050c]/80"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        className="h-[3.8cqw] w-[3.8cqw] text-[#f3dcae]"
                        aria-hidden="true"
                      >
                        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                        <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />
                      </svg>
                      {config.gate.buttonLabel}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 2: COUPLE HERO SPOTLIGHT STAGE */}
            {current.kind === "spotlight-hero" && (
              <motion.div
                key="spotlight-hero"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <RubySpotlightStage />

                <div className="pointer-events-none relative z-20 flex h-full w-full flex-col items-center px-[8%] pt-[8.5cqw] text-center">
                  <motion.p
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 0.92, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.15 }}
                    className="rh-font-serif italic text-[4cqw] text-[#f7eee6]"
                  >
                    {config.hero.eyebrow}
                  </motion.p>

                  <h1
                    className="rh-font-script rh-wipe-bride mt-[0.6cqw] text-[21cqw] leading-[0.8] text-[#fff6ee]"
                    style={{
                      textShadow:
                        "0 0 24px rgba(255,170,150,0.35), 0 6px 30px rgba(20,0,4,0.7)",
                    }}
                  >
                    {config.hero.brideName}
                  </h1>

                  <motion.span
                    initial={reduced ? { scale: 1 } : { opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.95,
                      ease: [0.3, 1.45, 0.5, 1],
                    }}
                    className="rh-font-serif italic my-[0.8cqw] text-[11cqw] font-medium leading-none text-[#f3dcae]"
                  >
                    &amp;
                  </motion.span>

                  <p
                    className="rh-font-script rh-wipe-groom text-[21cqw] leading-[0.8] text-[#fff6ee]"
                    style={{
                      textShadow:
                        "0 0 24px rgba(255,170,150,0.35), 0 6px 30px rgba(20,0,4,0.7)",
                    }}
                  >
                    {config.hero.groomName}
                  </p>

                  <motion.p
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 0.95, y: 0 }}
                    transition={{ duration: 0.65, delay: 2.1 }}
                    className="rh-font-serif italic mt-[3.4cqw] text-[4cqw] text-[#f7eee6]"
                  >
                    {config.hero.inviteLine}
                  </motion.p>

                  <motion.p
                    initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.65, delay: 2.35 }}
                    className="rh-font-disp mt-[2.6cqw] text-[4.4cqw] tracking-[0.32em] text-[#f3dcae]"
                  >
                    {config.hero.date}
                  </motion.p>

                  <motion.p
                    initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 0.92 }}
                    transition={{ duration: 0.65, delay: 2.55 }}
                    className="rh-font-serif italic mt-[1.2cqw] text-[3.8cqw] text-[#f7eee6]"
                  >
                    {config.hero.venue}
                  </motion.p>
                </div>
              </motion.div>
            )}

            {/* SCENE 3: BORDEAUX LACE ENVELOPE & SLIDING BLESSING LETTER */}
            {current.kind === "lace-letter" && (
              <motion.div
                key="lace-letter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <RubyLaceEnvelopeCard config={config} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Bottom HUD Controls (exact match to Hero Sections 01–06) */}
          <div className="absolute inset-x-0 bottom-0 z-40 bg-gradient-to-t from-[#120104]/85 via-[#120104]/40 to-transparent px-4 pb-3.5 pt-10 text-white">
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
                      ? "w-5 bg-[#f3dcae]"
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
                  aria-label="Previous scene"
                  className="cursor-pointer rounded-full border border-white/30 bg-black/35 px-3 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs transition hover:bg-black/60"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause story" : "Play story"}
                  className="cursor-pointer rounded-full border border-[#f3dcae]/65 bg-[#8f1426]/65 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#fff6ee] backdrop-blur-xs transition hover:bg-[#8f1426]/85"
                >
                  {playing ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next scene"
                  className="cursor-pointer rounded-full border border-white/30 bg-black/35 px-3 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs transition hover:bg-black/60"
                >
                  →
                </button>
              </div>

              <button
                type="button"
                onClick={handleReplay}
                className="cursor-pointer rounded-full border border-white/30 bg-black/35 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white/95 backdrop-blur-xs transition hover:bg-black/60"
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
