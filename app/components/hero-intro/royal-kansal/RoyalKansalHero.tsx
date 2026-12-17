"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./royal-kansal.css";
import { ROYAL_KANSAL_DATA, type RoyalKansalConfig } from "./royalKansalData";
import RoyalTabletOverlay from "./RoyalTabletOverlay";
import GodTikkaOverlay from "./GodTikkaOverlay";
import RoyalPetalsFireworks from "./RoyalPetalsFireworks";

interface RoyalKansalHeroProps {
  config?: RoyalKansalConfig;
}

export default function RoyalKansalHero({
  config = ROYAL_KANSAL_DATA,
}: RoyalKansalHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [gatesOpen, setGatesOpen] = useState(false);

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

  // Trigger 3D palace doors opening 0.9s after Scene 1 begins (when playing)
  useEffect(() => {
    if (current.kind !== "palace-gate") {
      setGatesOpen(false);
      return;
    }
    if (reduced) {
      setGatesOpen(true);
      return;
    }
    if (!playing || !inView) return;
    setGatesOpen(false);
    const openTimer = setTimeout(() => setGatesOpen(true), 850);
    return () => clearTimeout(openTimer);
  }, [activeIndex, current.kind, inView, playing, reduced]);

  // Auto-advance chapters when playing & visible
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
    setActiveIndex(0);
    setGatesOpen(false);
    setPlaying(true);
  };

  const overlayMode =
    current.kind === "palace-gate" || current.kind === "ganesha-courtyard"
      ? "night"
      : current.kind === "invitation-tablet" || current.kind === "rsvp-tablet"
        ? "petals"
        : "none";

  return (
    <section
      ref={sectionRef}
      aria-label="Royal Palace Engagement Hero"
      className={`rk-root w-full bg-[#f5ecdf] text-[#3a260b] ${
        !inView || !playing ? "rk-paused" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-0 py-0 sm:px-6 sm:py-8">
        {/* Exact 9:16 Stage Container (no top progress strip) */}
        <div className="relative aspect-[9/16] w-full max-w-[440px] sm:h-[min(85vh,782px)] sm:w-auto overflow-hidden bg-[#161529] shadow-[0_28px_80px_rgba(32,20,10,0.28)] [container-type:inline-size] sm:rounded-2xl sm:border sm:border-[#d7a648]/35">
          <AnimatePresence mode="sync">
            {current.kind === "palace-gate" && (
              <motion.div
                key="scene-palace-gate"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: "easeInOut" }}
                className="absolute inset-0 overflow-hidden"
                onClick={() => {
                  if (!gatesOpen) setGatesOpen(true);
                }}
              >
                <motion.div
                  initial={reduced ? { scale: 1 } : { scale: 1 }}
                  animate={
                    gatesOpen && !reduced
                      ? { scale: 1.24, y: "-1%" }
                      : { scale: 1.03, y: "0%" }
                  }
                  transition={{
                    duration: gatesOpen ? 3.5 : 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative h-full w-full will-change-transform"
                  style={{
                    transformOrigin: "50% 50%",
                    perspective: 1400,
                    perspectiveOrigin: "50% 50%",
                  }}
                >
                  {/* Illuminated Ganesha Courtyard Behind the Archway */}
                  <img
                    src={`${config.assetBase}/scene-2-ganesha.webp`}
                    alt="Lord Ganesha courtyard sanctuary"
                    className="absolute inset-0 h-full w-full object-cover select-none"
                    draggable={false}
                  />

                  {/* Warm Golden Inner Glow Behind Doors */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_38%_35%_at_50%_50%,rgba(255,212,125,0.42),transparent_70%)]"
                  />

                  {/* Left 3D Swinging Carved Brass Door */}
                  <motion.img
                    src={`${config.assetBase}/gate-left.webp`}
                    alt=""
                    initial={{ rotateY: 0, opacity: 1 }}
                    animate={
                      gatesOpen
                        ? { rotateY: 84, opacity: 0.85 }
                        : { rotateY: 0, opacity: 1 }
                    }
                    transition={{
                      duration: reduced ? 0.2 : 2.3,
                      ease: [0.65, 0, 0.35, 1],
                    }}
                    className="absolute max-w-none select-none will-change-transform"
                    style={{
                      left: "29.86%",
                      width: "20.14%",
                      top: "34.84%",
                      height: "28.59%",
                      transformOrigin: "left center",
                      backfaceVisibility: "hidden",
                    }}
                    draggable={false}
                  />

                  {/* Right 3D Swinging Carved Brass Door */}
                  <motion.img
                    src={`${config.assetBase}/gate-right.webp`}
                    alt=""
                    initial={{ rotateY: 0, opacity: 1 }}
                    animate={
                      gatesOpen
                        ? { rotateY: -84, opacity: 0.85 }
                        : { rotateY: 0, opacity: 1 }
                    }
                    transition={{
                      duration: reduced ? 0.2 : 2.3,
                      ease: [0.65, 0, 0.35, 1],
                    }}
                    className="absolute max-w-none select-none will-change-transform"
                    style={{
                      left: "50%",
                      width: "20.14%",
                      top: "34.84%",
                      height: "28.59%",
                      transformOrigin: "right center",
                      backfaceVisibility: "hidden",
                    }}
                    draggable={false}
                  />

                  {/* Foreground Sandstone Palace Facade, Dhol Drummers & Guests */}
                  <img
                    src={`${config.assetBase}/scene-1-facade.webp`}
                    alt="Palace gates with dhol drummers and welcoming family"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
                    draggable={false}
                  />
                </motion.div>
              </motion.div>
            )}

            {current.kind === "ganesha-courtyard" && (
              <motion.div
                key="scene-ganesha"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <motion.img
                  src={`${config.assetBase}/scene-2-ganesha.webp`}
                  alt="Lord Ganesha shrine with lotus pond and swans"
                  initial={reduced ? { scale: 1 } : { scale: 1.0 }}
                  animate={reduced ? { scale: 1 } : { scale: 1.09 }}
                  transition={{ duration: current.durationMs / 1000, ease: "easeOut" }}
                  className="h-full w-full object-cover select-none will-change-transform"
                  draggable={false}
                />
              </motion.div>
            )}

            {(current.kind === "invitation-tablet" ||
              current.kind === "rsvp-tablet") && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <motion.div
                  initial={reduced ? { scale: 1 } : { scale: 1.03 }}
                  animate={reduced ? { scale: 1 } : { scale: 1.0 }}
                  transition={{
                    duration: current.durationMs / 1000,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <img
                    src={`${config.assetBase}/scene-3-tablet-blank.webp`}
                    alt={current.label}
                    className="h-full w-full object-cover select-none"
                    draggable={false}
                  />
                  <RoyalTabletOverlay
                    mode={
                      current.kind === "invitation-tablet"
                        ? "invitation"
                        : "rsvp"
                    }
                    config={config}
                  />
                </motion.div>
              </motion.div>
            )}

            {current.kind === "god-tikka" && (
              <motion.div
                key="scene-tikka"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <motion.div
                  initial={reduced ? { scale: 1 } : { scale: 1.0 }}
                  animate={reduced ? { scale: 1 } : { scale: 1.06 }}
                  transition={{
                    duration: current.durationMs / 1000,
                    ease: "easeOut",
                  }}
                  className="relative h-full w-full will-change-transform"
                >
                  <img
                    src={`${config.assetBase}/scene-4-tikka.webp`}
                    alt="God Tikka Ceremony with couple and family elders"
                    className="h-full w-full object-cover select-none"
                    draggable={false}
                  />
                  <GodTikkaOverlay config={config} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Ambient Fireworks / Petals Overlay */}
          <RoyalPetalsFireworks mode={overlayMode} />

          {/* Bottom Interactive HUD Controls (clean bottom controls, zero top bar) */}
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#160f09]/85 via-[#160f09]/40 to-transparent px-4 pb-4 pt-12 text-white">
            {current.caption && (
              <p className="mb-3 text-center rk-font-serif text-base italic tracking-wide text-[#ffefd6] drop-shadow">
                {current.caption}
              </p>
            )}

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
                  className="cursor-pointer rounded-full border border-[#d7a648]/65 bg-[#d7a648]/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#fff6e5] backdrop-blur-xs transition hover:bg-[#d7a648]/40"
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
