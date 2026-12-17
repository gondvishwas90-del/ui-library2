"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./peacock-royal.css";
import {
  PEACOCK_ROYAL_DATA,
  type PeacockRoyalConfig,
} from "./peacockRoyalData";
import PeacockDoorsOverlay from "./PeacockDoorsOverlay";
import PeacockPetalsParticles from "./PeacockPetalsParticles";
import PeacockSceneOverlay from "./PeacockSceneOverlay";

interface PeacockRoyalHeroProps {
  config?: PeacockRoyalConfig;
}

export default function PeacockRoyalHero({
  config = PEACOCK_ROYAL_DATA,
}: PeacockRoyalHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [doorsOpen, setDoorsOpen] = useState(false);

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

  // Part the peacock feather doors ~1.05s after Scene 1 begins
  useEffect(() => {
    if (current.kind !== "peacock-doors") {
      setDoorsOpen(false);
      return;
    }
    if (reduced) {
      setDoorsOpen(true);
      return;
    }
    if (!playing || !inView) return;
    setDoorsOpen(false);
    const openTimer = setTimeout(() => setDoorsOpen(true), 1050);
    return () => clearTimeout(openTimer);
  }, [activeIndex, current.kind, inView, playing, reduced]);

  // Auto-advance chapters when playing & in view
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
    setDoorsOpen(false);
    setPlaying(true);
  };

  const plateSrc = (() => {
    switch (current.kind) {
      case "peacock-doors":
        return `${config.assetBase}/scene-1-doors.webp`;
      case "ganesh-jhula":
        return `${config.assetBase}/scene-2-ganesh.webp`;
      case "couple-card":
        return `${config.assetBase}/scene-3-couple-card.webp`;
      case "haldi":
        return `${config.assetBase}/scene-4-haldi.webp`;
      case "mehndi":
        return `${config.assetBase}/scene-5-mehndi.webp`;
      case "wedding-arch":
        return `${config.assetBase}/scene-6-sunset-river.webp`;
      case "sunset-varmala":
        return `${config.assetBase}/scene-7-varmala.webp`;
      case "reception":
        return `${config.assetBase}/scene-8-reception.webp`;
      case "baraat":
        return `${config.assetBase}/scene-9-baraat.webp`;
      case "blessings-rsvp":
        return `${config.assetBase}/scene-10-blessings.webp`;
    }
  })();

  return (
    <section
      ref={sectionRef}
      aria-label="Peacock Royal Wedding Introduction"
      className={`pr-root w-full bg-[#f5ecdf] text-[#3a2112] ${
        !inView || !playing ? "pr-paused" : ""
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-0 py-0 sm:px-6 sm:py-8">
        {/* Exact 9:16 Stage Container (no top progress strip) */}
        <div className="relative aspect-[9/16] w-full max-w-[440px] sm:h-[min(85vh,782px)] sm:w-auto overflow-hidden bg-[#102c2a] shadow-[0_28px_80px_rgba(32,20,10,0.28)] [container-type:inline-size] sm:rounded-2xl sm:border sm:border-[#d7a648]/40">
          <AnimatePresence mode="sync">
            {current.kind === "peacock-doors" ? (
              <motion.div
                key="scene-peacock-doors"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: "easeInOut" }}
                className="absolute inset-0 overflow-hidden"
              >
                <PeacockDoorsOverlay
                  imageSrc={plateSrc}
                  isOpen={doorsOpen}
                  onToggleOpen={() => setDoorsOpen((o) => !o)}
                />
              </motion.div>
            ) : (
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
                  animate={reduced ? { scale: 1 } : { scale: 1.06 }}
                  transition={{
                    duration: current.durationMs / 1000,
                    ease: "easeOut",
                  }}
                  className={`relative h-full w-full will-change-transform ${
                    current.kind === "ganesh-jhula" ? "pr-jhula-sway" : ""
                  }`}
                >
                  <img
                    src={plateSrc}
                    alt={current.label}
                    className="h-full w-full object-cover select-none"
                    draggable={false}
                  />

                  <PeacockSceneOverlay kind={current.kind} config={config} />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Ambient Bokeh Sparkles & Ceremony-Specific Falling Petals */}
          <PeacockPetalsParticles kind={current.kind} />

          {/* Compact Bottom HUD Controls (no top bar) */}
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#1f1008]/85 via-[#1f1008]/40 to-transparent px-4 pb-3.5 pt-10 text-white">
            <div className="mb-2 flex items-center justify-center gap-1">
              {scenes.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Jump to ${scene.label}`}
                  title={scene.label}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-5 bg-[#f3d382]"
                      : "w-1.5 bg-white/40 hover:bg-white/75"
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
                  className="cursor-pointer rounded-full border border-[#f3d382]/65 bg-[#c89b45]/30 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#fff6df] backdrop-blur-xs transition hover:bg-[#c89b45]/45"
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
