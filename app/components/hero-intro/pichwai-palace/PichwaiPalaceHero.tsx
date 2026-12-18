"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./pichwai-palace.css";
import {
  PICHWAI_PALACE_DATA,
  type PichwaiPalaceConfig,
} from "./pichwaiPalaceData";
import PichwaiAmbientLayer, { BaraatProcessionSvg } from "./PichwaiMotionLayers";
import PichwaiTextOverlay from "./PichwaiTextOverlay";

interface PichwaiPalaceHeroProps {
  config?: PichwaiPalaceConfig;
}

export default function PichwaiPalaceHero({
  config = PICHWAI_PALACE_DATA,
}: PichwaiPalaceHeroProps) {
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

  const plateSrc = (() => {
    switch (current.kind) {
      case "swans-pond":
        return `${config.assetBase}/scene-1-swans.webp`;
      case "couple-intro":
        return `${config.assetBase}/scene-2-couple.webp`;
      case "sangeet":
        return `${config.assetBase}/scene-3-sangeet.webp`;
      case "haldi":
        return `${config.assetBase}/scene-4-haldi.webp`;
      case "wedding-baraat":
        return `${config.assetBase}/scene-5-baraat.webp`;
      case "reception":
      case "rsvp":
        return `${config.assetBase}/scene-6-gala.webp`;
    }
  })();

  const cameraAnimate = (() => {
    if (reduced) return { scale: 1, x: "0%", y: "0%" };
    switch (current.kind) {
      case "swans-pond":
        return { scale: 1.07, x: "0%", y: "-1%" };
      case "couple-intro":
        return { scale: 1.06, x: "1.2%", y: "0%" };
      case "sangeet":
        return { scale: 1.06, x: "0%", y: "0.8%" };
      case "haldi":
        return { scale: 1.06, x: "-1%", y: "0%" };
      case "wedding-baraat":
        return { scale: 1.05, x: "0%", y: "0%" };
      case "reception":
        return { scale: 1.06, x: "1%", y: "0%" };
      case "rsvp":
        return { scale: 1.07, x: "0%", y: "-0.8%" };
    }
  })();

  return (
    <section
      ref={sectionRef}
      aria-label="Pichwai Palace Wedding Introduction"
      className={`pw-root w-full bg-[#e8f2ef] text-[#325300] ${
        !inView || !playing ? "pw-paused" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-0 py-0 sm:px-6 sm:py-8">
        {/* Exact 9:16 Stage Container (no top progress strip) */}
        <div className="relative aspect-[9/16] w-full max-w-[440px] sm:h-[min(85vh,782px)] sm:w-auto overflow-hidden bg-[#c9e3e7] shadow-[0_28px_80px_rgba(24,52,48,0.22)] [container-type:inline-size] sm:rounded-2xl sm:border sm:border-[#9ebcb5]/60">
          <AnimatePresence mode="sync">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <motion.div
                initial={reduced ? { scale: 1 } : { scale: 1.02 }}
                animate={cameraAnimate}
                transition={{
                  duration: current.durationMs / 1000,
                  ease: "easeOut",
                }}
                className="relative h-full w-full will-change-transform"
              >
                <img
                  src={plateSrc}
                  alt={current.label}
                  className="h-full w-full object-cover select-none"
                  draggable={false}
                />

                {current.kind === "wedding-baraat" && <BaraatProcessionSvg />}

                <PichwaiTextOverlay kind={current.kind} config={config} />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Twinkling Night Stars, Birds, Butterflies & Drifting Petals */}
          <PichwaiAmbientLayer kind={current.kind} />

          {/* Compact Bottom HUD Controls (no top strip) */}
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#0d221c]/82 via-[#0d221c]/38 to-transparent px-4 pb-3.5 pt-10 text-white">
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
                      ? "w-5 bg-[#f2f2aa]"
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
                  className="cursor-pointer rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-wider text-white backdrop-blur-xs transition hover:bg-black/55"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause story" : "Play story"}
                  className="cursor-pointer rounded-full border border-[#f2f2aa]/65 bg-[#325300]/55 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#ffffc1] backdrop-blur-xs transition hover:bg-[#325300]/75"
                >
                  {playing ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next scene"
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
