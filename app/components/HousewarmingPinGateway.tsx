"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import hwData from "../data/housewarmingCoded.json";

type SceneStep = 1 | 2 | 3 | 4;

export default function HousewarmingPinGateway() {
  const [opened, setOpened] = useState(false);
  const [scene, setScene] = useState<SceneStep>(1);
  const [paused, setPaused] = useState(false);

  // Auto-advance through Scene 2 -> Scene 3 -> Scene 4 once opened
  useEffect(() => {
    if (!opened || paused) return;
    if (scene === 4) return;
    const delay = scene === 1 ? 600 : scene === 2 ? 7500 : 7500;
    const timer = setTimeout(() => {
      setScene((s) => (s < 4 ? ((s + 1) as SceneStep) : s));
    }, delay);
    return () => clearTimeout(timer);
  }, [opened, paused, scene]);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setPaused(false);
    setScene(2);
  };

  const handleReplay = () => {
    setOpened(false);
    setPaused(false);
    setScene(1);
  };

  return (
    <section className="w-full bg-[#f5e9c3] text-[#443510] border-b border-[#8a6c41]/30">
      <SectionHeader
        number="05"
        title="HOUSEWARMING GATEWAY — CODED LAYERED DESIGN"
        description=""
      />

      {/* Crisp Phone-Responsive Portrait Stage (Zero <video>, 100% Layered Cutouts + Editable HTML Text) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-gradient-to-b from-[#f7e8c7] via-[#f5e9c3] to-[#efe0b5]">
        <div className="relative w-full max-w-[460px] h-[85vh] min-h-[650px] sm:rounded-2xl overflow-hidden bg-[#f5e9c3] shadow-[0_26px_60px_-20px_rgba(118,74,46,0.35)] border border-[#8a6c41]/25">
          {/* Base Handmade Paper Texture */}
          <img
            src="/templates/housewarming-pin/img/paper-bg.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          <AnimatePresence mode="wait">
            {/* SCENE 1: INVOCATION / GANESHA ARCH + ELEPHANTS */}
            {scene === 1 && (
              <motion.div
                key="scene-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.6 } }}
                className="absolute inset-0"
              >
                {/* Top Sandstone Arch + 7 Brass Bells + Ganesha */}
                <motion.img
                  src="/templates/housewarming-pin/img/s1-arch.png"
                  alt="Sandstone arch with hanging bells and Ganesha"
                  initial={{ y: -55, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-0 inset-x-0 w-full h-[49%] object-cover object-top pointer-events-none"
                />

                {/* Bottom Elephants + Balustrade + Pink Lotuses */}
                <motion.img
                  src="/templates/housewarming-pin/img/s1-bottom.png"
                  alt="Ceremonial elephants and lotus pond"
                  initial={{ y: 55, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 inset-x-0 w-full h-[39%] object-cover object-bottom pointer-events-none"
                />

                {/* Editable HTML Mantra */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="absolute inset-x-6 top-[49%] text-center"
                >
                  <p className="font-cinzel text-[11px] font-semibold tracking-[0.2em] text-[#695c36]">
                    {hwData.scene1.mantra}
                  </p>
                </motion.div>

                {/* Tap to Open Trigger */}
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open Housewarming invitation"
                  className="absolute inset-0 z-20 flex flex-col items-center justify-end gap-2 pb-10 px-6 cursor-pointer"
                >
                  <span className="font-cinzel text-[10px] tracking-[0.2em] uppercase px-4 py-2 rounded-full bg-[#fff9eb]/92 border border-[#8a6c41]/45 text-[#764a2e] shadow-md">
                    Tap to Enter Ceremony
                  </span>
                  <span className="pk-intro-action font-jost text-[10px] font-semibold tracking-[0.25em] uppercase text-[#764a2e]">
                    Tap to open
                  </span>
                </button>
              </motion.div>
            )}

            {/* SCENE 2: HOUSE WARMING CEREMONY + CHHATRI + 4 KAMDHENU COWS */}
            {scene === 2 && (
              <motion.div
                key="scene-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.6 } }}
                className="absolute inset-0"
              >
                {/* Top Corner Vines & Banana Leaves */}
                <motion.img
                  src="/templates/housewarming-pin/img/s2-vines.png"
                  alt=""
                  initial={{ y: -35, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-0 inset-x-0 w-full h-[28%] object-cover object-top pointer-events-none"
                />

                {/* Mid-Left Sandstone Chhatri Pavilion */}
                <motion.img
                  src="/templates/housewarming-pin/img/s2-chhatri.png"
                  alt="Rajasthani sandstone chhatri"
                  initial={{ x: -65, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-[38%] w-[52%] h-[42%] object-contain object-left pointer-events-none"
                />

                {/* Bottom 4 Kamdhenu Cows + Balustrade + Lotuses */}
                <motion.img
                  src="/templates/housewarming-pin/img/s2-cows.png"
                  alt="Four decorated Kamdhenu cows"
                  initial={{ y: 55, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 inset-x-0 w-full h-[32%] object-cover object-bottom pointer-events-none"
                />

                {/* Editable HTML Ceremony Typography */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.45 }}
                  className="relative z-10 px-6 pt-16 text-center"
                >
                  <h3 className="font-great-vibes text-4xl sm:text-5xl text-[#764a2e] leading-tight">
                    {hwData.scene2.titleLine1}
                    <br />
                    {hwData.scene2.titleLine2}
                  </h3>
                  <p className="mt-4 font-cormorant text-[13px] leading-relaxed text-[#914b32] whitespace-pre-line font-medium">
                    {hwData.scene2.verse}
                  </p>
                  <p className="mt-3 font-cormorant text-[13px] leading-relaxed text-[#756943] whitespace-pre-line">
                    {hwData.scene2.hosts}
                  </p>
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 3 & 4: SCALLOPED ARCH + TWIN DOMES + WALKING ELEPHANT */}
            {(scene === 3 || scene === 4) && (
              <motion.div
                key="scene-3-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.6 } }}
                className="absolute inset-0"
              >
                {/* Top Scalloped Arch + Pink Lotus Buds */}
                <motion.img
                  src="/templates/housewarming-pin/img/s3-arch.png"
                  alt="Scalloped sandstone arch"
                  initial={{ y: -55, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-0 inset-x-0 w-full h-[36%] object-cover object-top pointer-events-none"
                />

                {/* Bottom Twin Domes + Lit Diyas + Elephant + Lotuses */}
                <motion.img
                  src="/templates/housewarming-pin/img/s3-bottom.png"
                  alt="Palace domes and ceremonial elephant"
                  initial={{ y: 55, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 inset-x-0 w-full h-[42%] object-cover object-bottom pointer-events-none"
                />

                {/* Scene 3 vs Scene 4 Editable HTML Copy */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 text-center -translate-y-4">
                  {scene === 3 ? (
                    <motion.div
                      key="copy-3"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.35 }}
                    >
                      <h3 className="font-great-vibes text-4xl sm:text-5xl text-[#b7241a]">
                        {hwData.scene3.title}
                      </h3>
                      <p className="mt-3 font-cormorant text-sm font-bold tracking-[0.14em] text-[#524a27]">
                        {hwData.scene3.date}
                      </p>
                      <p className="font-cormorant text-sm font-bold text-[#524a27]">
                        {hwData.scene3.year}
                      </p>
                      <p className="mt-1 font-cormorant text-xs font-semibold text-[#524a27]">
                        {hwData.scene3.time}
                      </p>
                      <p className="mt-2 font-cinzel text-[10px] tracking-[0.2em] text-[#b7241a]">
                        {hwData.scene3.at}
                      </p>
                      <p className="mt-1 font-cormorant text-xs leading-relaxed text-[#524a27] whitespace-pre-line">
                        {hwData.scene3.venue}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy-4"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      <h3 className="font-great-vibes text-5xl text-[#9a4330]">
                        {hwData.scene4.title}
                      </h3>
                      <p className="mt-3 font-cinzel text-xs tracking-[0.22em] uppercase text-[#4f4f28] font-semibold">
                        {hwData.scene4.family}
                      </p>
                      <button
                        type="button"
                        onClick={handleReplay}
                        className="mt-6 px-5 py-2 rounded-full bg-[#764a2e] text-[#fff9eb] font-cinzel text-[10px] tracking-[0.2em] uppercase shadow-md hover:bg-[#5e3922] transition cursor-pointer"
                      >
                        Replay Gateway ↺
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Scene Stepper & Controls once opened */}
          {opened && (
            <div className="absolute bottom-3 inset-x-4 z-30 flex items-center justify-between gap-2">
              <div className="flex gap-1">
                {([1, 2, 3, 4] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setScene(s);
                    }}
                    className={`w-6 h-6 rounded-full font-jost text-[10px] font-bold transition cursor-pointer ${
                      scene === s
                        ? "bg-[#764a2e] text-[#fff9eb]"
                        : "bg-[#fff9eb]/85 text-[#764a2e] border border-[#8a6c41]/30"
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
                  className="px-3 py-1 rounded-full bg-[#3a1a3c]/75 backdrop-blur-sm text-[#fdf0e6] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
                >
                  {paused ? "Play ▶" : "Pause ❚❚"}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-3 py-1 rounded-full bg-[#3a1a3c]/75 backdrop-blur-sm text-[#fdf0e6] font-jost text-[10px] tracking-[0.14em] uppercase cursor-pointer"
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
