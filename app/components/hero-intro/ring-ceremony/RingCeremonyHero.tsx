"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./ring-ceremony.css";
import {
  RING_CEREMONY_DATA,
  type RingCeremonyConfig,
  type RingSceneMotion,
} from "./ringCeremonyData";
import RingInvitationCard from "./RingInvitationCard";
import RingSparkleOverlay, { RingDiamondGlints } from "./RingSparkleOverlay";

interface RingCeremonyHeroProps {
  config?: RingCeremonyConfig;
}

function getSceneMotionProps(motionType: RingSceneMotion, durationSec: number) {
  switch (motionType) {
    case "dolly-in":
      return {
        initial: { scale: 1.0, y: "0%" },
        animate: { scale: 1.14, y: "-1.5%" },
        transition: { duration: durationSec, ease: "easeOut" as const },
      };
    case "couple-walk":
      return {
        initial: { scale: 1.02, y: "0.8%" },
        animate: { scale: 1.12, y: "-1%" },
        transition: { duration: durationSec, ease: [0.22, 1, 0.36, 1] as const },
      };
    case "rear-follow":
      return {
        initial: { scale: 1.01, x: "0%" },
        animate: { scale: 1.11, x: "-0.6%" },
        transition: { duration: durationSec, ease: "easeInOut" as const },
      };
    case "pan-gentle":
      return {
        initial: { scale: 1.07, x: "-1.4%" },
        animate: { scale: 1.03, x: "1.2%" },
        transition: { duration: durationSec, ease: "easeInOut" as const },
      };
    case "soft-push":
      return {
        initial: { scale: 1.01 },
        animate: { scale: 1.09 },
        transition: { duration: durationSec, ease: "easeOut" as const },
      };
    case "card-hold":
      return {
        initial: { scale: 1.04 },
        animate: { scale: 1.0 },
        transition: { duration: durationSec, ease: [0.22, 1, 0.36, 1] as const },
      };
    case "ring-focus":
      return {
        initial: { scale: 1.0 },
        animate: { scale: 1.08 },
        transition: { duration: durationSec, ease: "easeOut" as const },
      };
  }
}

export default function RingCeremonyHero({
  config = RING_CEREMONY_DATA,
}: RingCeremonyHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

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
    setActiveIndex(0);
    setPlaying(true);
  };

  const motionProps = reduced
    ? { initial: { scale: 1 }, animate: { scale: 1 }, transition: { duration: 0.2 } }
    : getSceneMotionProps(current.motion, current.durationMs / 1000);

  return (
    <section
      ref={sectionRef}
      aria-label={`${config.ceremonyTitle} hero story`}
      className={`rc-root w-full bg-[#f5efe6] text-[#2c2219] ${
        !inView || !playing ? "rc-paused" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-0 py-0 sm:px-6 sm:py-8">
        {/* Exact 9:16 Stage Container (keeps image-locked overlays pixel-accurate on desktop & mobile) */}
        <div className="relative aspect-[9/16] w-full max-w-[440px] sm:h-[min(85vh,782px)] sm:w-auto overflow-hidden bg-[#ebe1d3] shadow-[0_28px_80px_rgba(44,34,25,0.22)] [container-type:inline-size] sm:rounded-2xl sm:border sm:border-[#c9a15d]/35">
          {/* Scene Plates with Warm Crossfade + 3D Depth Motion */}
          <AnimatePresence mode="sync">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: "easeInOut" }}
              className="absolute inset-0 will-change-transform"
              style={{ perspective: 1200 }}
            >
              <motion.div
                initial={motionProps.initial}
                animate={motionProps.animate}
                transition={motionProps.transition}
                className="relative h-full w-full will-change-transform"
              >
                <img
                  src={`${config.assetBase}/${current.image}`}
                  alt={current.label}
                  className="h-full w-full object-cover select-none"
                  draggable={false}
                />

                {/* Editable HTML Invitation Overlay for Scene 6 */}
                {current.isCard && (
                  <RingInvitationCard invitation={config.invitation} />
                )}

                {/* Pixel-Locked Diamond Ring Glints for Scene 7 */}
                {current.hasRingGlint && <RingDiamondGlints />}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Ambient Petals & Chandelier Motes */}
          <RingSparkleOverlay />

          {/* Bottom Interactive HUD & Playback Controls */}
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#1a130d]/85 via-[#1a130d]/45 to-transparent px-4 pb-4 pt-14 text-white">
            {current.caption && !current.isCard && (
              <p className="mb-3 text-center rc-font-serif text-base italic tracking-wide text-[#faf1e2] drop-shadow">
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
                  className="cursor-pointer rounded-full border border-[#e3c389]/60 bg-[#e3c389]/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#fff6e5] backdrop-blur-xs transition hover:bg-[#e3c389]/35"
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
