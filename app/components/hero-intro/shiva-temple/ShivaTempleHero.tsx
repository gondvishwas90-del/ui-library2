"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./shiva-temple.css";
import {
  SHIVA_TEMPLE_DATA,
  type ShivaTempleConfig,
} from "./shivaTempleData";
import ShivaMonogram from "./ShivaMonogram";
import ShivaBlessingsOverlay from "./ShivaBlessingsOverlay";

interface ShivaTempleHeroProps {
  config?: ShivaTempleConfig;
}

const BUBBLES = [
  { left: "14%", delay: "-1s", time: "8.5s", dx: "10px", size: 8 },
  { left: "29%", delay: "-4s", time: "9.5s", dx: "-12px", size: 6 },
  { left: "48%", delay: "-2s", time: "10s", dx: "14px", size: 9 },
  { left: "69%", delay: "-5.5s", time: "8.2s", dx: "-10px", size: 7 },
  { left: "84%", delay: "-3s", time: "9.2s", dx: "11px", size: 8 },
];

export default function ShivaTempleHero({
  config = SHIVA_TEMPLE_DATA,
}: ShivaTempleHeroProps) {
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
      case "celestial-hands":
        return `${config.assetBase}/scene-1-hands.webp`;
      case "sacred-feet":
        return `${config.assetBase}/scene-2-feet.webp`;
      case "beach-abhishekam":
        return `${config.assetBase}/scene-3-beach.webp`;
      case "sunlit-rings":
        return `${config.assetBase}/scene-4-rings.webp`;
      case "ganesha-family":
      case "closing-shivling":
        return `${config.assetBase}/scene-5-water-blank.webp`;
      case "mandap-exchange":
        return `${config.assetBase}/scene-6-mandap.webp`;
    }
  })();

  const showBubbles =
    current.kind === "sacred-feet" ||
    current.kind === "ganesha-family" ||
    current.kind === "closing-shivling";

  return (
    <section
      ref={sectionRef}
      aria-label="Shiva Theme Engagement Hero"
      className={`st-root w-full bg-[#e9f4f7] text-[#0d3556] ${
        !inView || !playing ? "st-paused" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-0 py-0 sm:px-6 sm:py-8">
        {/* Exact 9:16 Stage Container (no top strip) */}
        <div className="relative aspect-[9/16] w-full max-w-[440px] sm:h-[min(85vh,782px)] sm:w-auto overflow-hidden bg-[#bce2ea] shadow-[0_28px_80px_rgba(13,53,86,0.2)] [container-type:inline-size] sm:rounded-2xl sm:border sm:border-[#7ec3d6]/45">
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
                initial={reduced ? { scale: 1 } : { scale: 1.0 }}
                animate={reduced ? { scale: 1 } : { scale: 1.07 }}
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

                {/* Scene 1 Top Celestial Monogram Reveal */}
                {current.kind === "celestial-hands" && (
                  <div className="pointer-events-none absolute inset-x-0 top-[14%] z-20 flex justify-center">
                    <ShivaMonogram
                      leftChar={config.monogramLeft}
                      rightChar={config.monogramRight}
                    />
                  </div>
                )}

                {/* Editable Overlays for Scenes 3–7 */}
                {(current.kind === "beach-abhishekam" ||
                  current.kind === "sunlit-rings" ||
                  current.kind === "ganesha-family" ||
                  current.kind === "mandap-exchange" ||
                  current.kind === "closing-shivling") && (
                  <ShivaBlessingsOverlay kind={current.kind} config={config} />
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Subtle Shimmering Water Bubbles on Aquatic Scenes */}
          {showBubbles && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            >
              {BUBBLES.map((b, idx) => (
                <span
                  key={idx}
                  className="st-bubble absolute bottom-0 rounded-full border border-white/75 bg-white/35 shadow-xs"
                  style={{
                    left: b.left,
                    width: `${b.size}px`,
                    height: `${b.size}px`,
                    ["--st-delay" as string]: b.delay,
                    ["--st-time" as string]: b.time,
                    ["--st-dx" as string]: b.dx,
                  }}
                />
              ))}
            </div>
          )}

          {/* Compact Bottom HUD Controls (no top bar) */}
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#0b253a]/80 via-[#0b253a]/35 to-transparent px-4 pb-3.5 pt-10 text-white">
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
                  className="cursor-pointer rounded-full border border-[#8bd8ec]/65 bg-[#8bd8ec]/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs transition hover:bg-[#8bd8ec]/40"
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
