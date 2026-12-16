"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const STAGE_ASPECT = 941 / 1672; // 0.562799 portrait cutout lock

const TIMELINE = {
  untieAt: 0.28,
  untieDuration: 1.35,
  swingAt: 0.92,
  swingDuration: 1.95,
  dollyDuration: 3.75,
  revealAt: 2.95,
  unmountAt: 4.05,
};

const NIGHT_STARS = Array.from({ length: 22 }, (_, i) => ({
  left: `${8 + ((i * 47 + 13) % 84)}%`,
  top: `${4 + ((i * 29 + 7) % 38)}%`,
  size: `${2 + (i % 3)}px`,
  delay: `${((i * 0.37) % 3.2).toFixed(2)}s`,
  duration: `${(2.4 + ((i * 0.41) % 2.1)).toFixed(2)}s`,
}));

export default function PearlKnotGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [inView, setInView] = useState(true);
  const [triggered, setTriggered] = useState(false);
  const [ready, setReady] = useState(false);
  const [gateGone, setGateGone] = useState(false);
  const [cycle, setCycle] = useState(0);

  const stars = useMemo(() => NIGHT_STARS, []);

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

  const handleUntie = () => {
    if (triggered) return;
    clearTimers();
    setTriggered(true);
    timersRef.current.push(
      setTimeout(() => setReady(true), TIMELINE.revealAt * 1000),
      setTimeout(() => setGateGone(true), TIMELINE.unmountAt * 1000)
    );
  };

  const handleReplay = () => {
    clearTimers();
    setReady(false);
    setGateGone(false);
    setTriggered(false);
    setCycle((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      className={`pk-root w-full bg-[#0b1530] text-[#fff8ec] border-b border-[#c6a46e]/25 ${
        !inView ? "pk-paused" : ""
      }`}
    >
      <SectionHeader
        number="03"
        title="PEARL KNOT GATEWAY — PURE 3D CODE"
        description=""
        dark
      />

      {/* Phone-Responsive Centered Portrait Stage (edge-to-edge on mobile, framed portrait on desktop) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-gradient-to-b from-[#0b1530] via-[#101b38] to-[#0b1530]">
        <header
          aria-label="Wedding invitation opening"
          className="relative w-full max-w-[460px] h-[85vh] min-h-[650px] sm:rounded-2xl overflow-hidden isolate bg-[#0d1939] shadow-[0_0_80px_rgba(0,0,0,0.65)] border border-[#c6a46e]/25 [container-type:size]"
        >
          {/* Layer -3: Full-Bleed Twilight Night Mandap Hero with Subtle Depth Dolly */}
          <motion.img
            key={`bg-${cycle}`}
            src="/templates/pearl-knot/img/intro-knot-end-night-hd.webp"
            alt="Moonlit floral wedding mandap garden"
            className="absolute inset-0 -z-[3] w-full h-full object-cover will-change-transform"
            style={{ transformOrigin: "50% 68%" }}
            initial={{ scale: 0.91 }}
            animate={triggered ? { scale: 1 } : { scale: 0.91 }}
            transition={{
              delay: 1.15,
              duration: 2.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

          {/* Layer -2: Pure-Code Twinkling Twilight Stars */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-[2] overflow-hidden"
            style={{
              opacity: triggered ? 1 : 0,
              transition: "opacity 1.2s ease 0.4s",
            }}
          >
            {stars.map((s, idx) => (
              <span
                key={idx}
                className="pk-star absolute block"
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  animationDelay: s.delay,
                  animationDuration: s.duration,
                }}
              />
            ))}
          </div>

          {/* Layer -1: Hero Atmospheric Glow Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-[1]"
            style={{
              background:
                "linear-gradient(180deg, transparent 6%, transparent 19%, rgba(255,248,236,0.08) 42%, rgba(7,15,38,0.22) 100%)",
              opacity: ready ? 1 : 0,
              transition: "opacity 1.1s ease",
            }}
          />

          {/* Pure-Code 3D Archway, Carved Ivory Doors, Satin Ribbon Bow & Pearl Brooch */}
          <AnimatePresence>
            {!gateGone && (
              <motion.div
                key={`gate-layer-${cycle}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[2] overflow-hidden [container-type:size]"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.35 } }}
              >
                {/* Warm Champagne Chandelier Backlight behind Closed Filigree (fades to reveal twilight sky as brooch flashes) */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 68% 60% at 50% 50%, rgba(255,233,190,0.92) 0%, rgba(196,148,94,0.88) 48%, rgba(56,39,28,0.94) 100%)",
                    opacity: triggered ? 0 : 1,
                    transition: "opacity 0.65s ease 0.12s",
                  }}
                />

                {/* Aspect-Locked 3D Portal Stage */}
                <motion.div
                  className="absolute left-1/2 top-1/2 will-change-transform"
                  style={{
                    width: `max(100cqw, calc(100cqh * ${STAGE_ASPECT}))`,
                    aspectRatio: `${STAGE_ASPECT} / 1`,
                    x: "-50%",
                    y: "-50%",
                    transformOrigin: "50% 62%",
                    perspective: 1400,
                    perspectiveOrigin: "50% 52%",
                    transformStyle: "preserve-3d",
                  }}
                  initial={{ scale: 1, opacity: 1 }}
                  animate={
                    triggered
                      ? {
                          scale: [1, 1.05, 1.56, 2.24],
                          opacity: [1, 1, 0.92, 0],
                        }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{
                    duration: triggered ? TIMELINE.dollyDuration : 0.4,
                    times: triggered ? [0, 0.36, 0.72, 1] : undefined,
                    ease: [0.42, 0, 0.2, 1],
                  }}
                >
                  {/* 1. Left Carved Ivory Filigree Gate (swings inward +84deg in 3D) */}
                  <motion.img
                    src="/templates/pearl-knot/cutouts/door-left-hd.webp"
                    alt=""
                    className="absolute max-w-none will-change-transform"
                    style={{
                      left: "11.26%",
                      top: "17.10%",
                      width: "38.79%",
                      height: "70.33%",
                      transformOrigin: "left center",
                      backfaceVisibility: "hidden",
                    }}
                    initial={{ rotateY: 0, opacity: 1 }}
                    animate={
                      triggered
                        ? { rotateY: 84, opacity: 0.85 }
                        : { rotateY: 0, opacity: 1 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.swingAt : 0,
                      duration: triggered ? TIMELINE.swingDuration : 0,
                      ease: [0.55, 0.05, 0.22, 1],
                    }}
                  />

                  {/* 2. Right Carved Ivory Filigree Gate (swings inward -84deg in 3D) */}
                  <motion.img
                    src="/templates/pearl-knot/cutouts/door-right-hd.webp"
                    alt=""
                    className="absolute max-w-none will-change-transform"
                    style={{
                      left: "49.95%",
                      top: "17.10%",
                      width: "38.79%",
                      height: "70.33%",
                      transformOrigin: "right center",
                      backfaceVisibility: "hidden",
                    }}
                    initial={{ rotateY: 0, opacity: 1 }}
                    animate={
                      triggered
                        ? { rotateY: -84, opacity: 0.85 }
                        : { rotateY: 0, opacity: 1 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.swingAt : 0,
                      duration: triggered ? TIMELINE.swingDuration : 0,
                      ease: [0.55, 0.05, 0.22, 1],
                    }}
                  />

                  {/* 3. Left Champagne Satin Bow & Ribbon Tail (unties & sweeps left behind arch pillars) */}
                  <motion.img
                    src="/templates/pearl-knot/cutouts/ribbon-left-hd.webp"
                    alt=""
                    className="absolute max-w-none will-change-transform"
                    style={{
                      left: "5.31%",
                      top: "45.57%",
                      width: "44.74%",
                      height: "35.29%",
                      transformOrigin: "left center",
                    }}
                    initial={{
                      x: "0%",
                      y: "0%",
                      rotateZ: 0,
                      rotateY: 0,
                      scaleX: 1,
                      opacity: 1,
                    }}
                    animate={
                      triggered
                        ? {
                            x: ["0%", "-16%", "-105%"],
                            y: ["0%", "7%", "24%"],
                            rotateZ: [0, -7, -19],
                            rotateY: [0, 18, 36],
                            scaleX: [1, 0.92, 0.5],
                            opacity: [1, 1, 0],
                          }
                        : {
                            x: "0%",
                            y: "0%",
                            rotateZ: 0,
                            rotateY: 0,
                            scaleX: 1,
                            opacity: 1,
                          }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.untieAt : 0,
                      duration: triggered ? TIMELINE.untieDuration : 0,
                      times: [0, 0.36, 1],
                      ease: [0.35, 0.05, 0.22, 1],
                    }}
                  />

                  {/* 4. Right Champagne Satin Bow & Ribbon Tail (unties & sweeps right behind arch pillars) */}
                  <motion.img
                    src="/templates/pearl-knot/cutouts/ribbon-right-hd.webp"
                    alt=""
                    className="absolute max-w-none will-change-transform"
                    style={{
                      left: "49.95%",
                      top: "45.57%",
                      width: "44.85%",
                      height: "35.29%",
                      transformOrigin: "right center",
                    }}
                    initial={{
                      x: "0%",
                      y: "0%",
                      rotateZ: 0,
                      rotateY: 0,
                      scaleX: 1,
                      opacity: 1,
                    }}
                    animate={
                      triggered
                        ? {
                            x: ["0%", "16%", "105%"],
                            y: ["0%", "7%", "24%"],
                            rotateZ: [0, 7, 19],
                            rotateY: [0, -18, -36],
                            scaleX: [1, 0.92, 0.5],
                            opacity: [1, 1, 0],
                          }
                        : {
                            x: "0%",
                            y: "0%",
                            rotateZ: 0,
                            rotateY: 0,
                            scaleX: 1,
                            opacity: 1,
                          }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.untieAt : 0,
                      duration: triggered ? TIMELINE.untieDuration : 0,
                      times: [0, 0.36, 1],
                      ease: [0.35, 0.05, 0.22, 1],
                    }}
                  />

                  {/* 5. Outer White Floral Archway & Marble Pillars (tucks ribbon edges naturally underneath) */}
                  <img
                    src="/templates/pearl-knot/cutouts/arch-frame-hd.webp"
                    alt=""
                    className="absolute inset-0 h-full w-full will-change-transform"
                    style={{ transform: "translateZ(0)" }}
                  />

                  {/* 6. Ambient Pearl Brooch Halo while Idle */}
                  {!triggered && (
                    <div
                      className="pk-brooch-glow absolute rounded-full"
                      style={{
                        left: "49.95%",
                        top: "54.78%",
                        width: "19%",
                        aspectRatio: "1 / 1",
                      }}
                    />
                  )}

                  {/* 7. Center Pearl & Diamond Brooch */}
                  <motion.img
                    src="/templates/pearl-knot/cutouts/pearl-brooch-hd.webp"
                    alt=""
                    className="absolute max-w-none will-change-transform"
                    style={{
                      left: "44.42%",
                      top: "51.67%",
                      width: "11.05%",
                      height: "6.22%",
                      transformOrigin: "center center",
                    }}
                    initial={{ scale: 1, opacity: 1 }}
                    animate={
                      triggered
                        ? { scale: [1, 1.25, 0.55], opacity: [1, 1, 0] }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={{
                      duration: triggered ? 0.72 : 0,
                      times: [0, 0.35, 1],
                      ease: "easeOut",
                    }}
                  />

                  {/* 8. Optical Brooch Starburst Flare upon "Tap to untie" */}
                  <motion.div
                    className="absolute rounded-full will-change-transform"
                    style={{
                      left: "49.95%",
                      top: "54.78%",
                      width: "26%",
                      aspectRatio: "1 / 1",
                      x: "-50%",
                      y: "-50%",
                      background:
                        "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,246,224,0.92) 22%, rgba(242,216,170,0.45) 52%, transparent 74%)",
                    }}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={
                      triggered
                        ? { scale: [0.35, 2.25, 3.4], opacity: [0, 0.98, 0] }
                        : { scale: 0.3, opacity: 0 }
                    }
                    transition={{
                      duration: triggered ? 0.95 : 0,
                      times: [0, 0.32, 1],
                      ease: "easeOut",
                    }}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Layer 5: Fullscreen "Tap to untie" Intro Trigger */}
          <button
            type="button"
            onClick={handleUntie}
            aria-label="Untie and open the Pearl Knot invitation"
            className={`absolute inset-0 z-[5] w-full border-0 flex flex-col items-center justify-end gap-2 px-5 pb-[42px] bg-transparent text-[#493a37] cursor-pointer transition-all duration-500 ${
              triggered
                ? "opacity-0 invisible pointer-events-none"
                : "opacity-100 visible"
            }`}
          >
            <span className="font-cinzel font-medium text-[10px] leading-none tracking-[0.14em] uppercase px-[18px] py-[10px] rounded-full text-[#493a37] border border-[#755134]/25 bg-[#fffaf4]/85 backdrop-blur-[8px] shadow-[0_7px_24px_rgba(86,56,35,0.12)]">
              A promise tied with love
            </span>
            <span className="pk-intro-action font-jost font-medium text-[10px] leading-none tracking-[0.2em] uppercase text-[#493a37]">
              Tap to untie
            </span>
          </button>

          {/* Layer 3: Hero Copy (Kabir & Aanya) */}
          <div
            className="absolute z-[3] inset-[5%_10%_36%] px-4 flex flex-col items-center justify-center text-center text-[#fff8ec]"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready ? "none" : "translateY(18px)",
              transition:
                "opacity 1.15s 0.12s ease, transform 1.15s 0.12s cubic-bezier(0.2, 0.8, 0.2, 1)",
              pointerEvents: ready ? "auto" : "none",
            }}
          >
            <p className="font-cinzel font-medium text-[9px] leading-[1.5] tracking-[0.18em] uppercase mb-[10px]">
              Together with their families
            </p>
            <h1
              className="flex flex-col items-center font-normal text-[#fff8ec]"
              style={{ textShadow: "0 3px 24px rgba(2,8,24,0.72)" }}
            >
              <span className="font-great-vibes font-normal text-[58px] leading-[0.82]">
                Kabir
              </span>
              <em className="not-italic font-normal text-[18px] leading-none my-[5px] text-[#c6a46e]">
                &amp;
              </em>
              <span className="font-great-vibes font-normal text-[58px] leading-[0.82]">
                Aanya
              </span>
            </h1>

            <span
              aria-hidden="true"
              className="text-[13px] my-[12px] mb-[8px] text-[#c6a46e]"
            >
              ✦
            </span>

            <p className="font-medium text-[11px] leading-[1.35] max-w-[280px] my-[3px]">
              Son of Mr. Raj Malhotra &amp; Mrs. Meera Malhotra
            </p>
            <p className="font-medium text-[11px] leading-[1.35] max-w-[280px] my-[3px]">
              Daughter of Mr. Vikram Shah &amp; Mrs. Anjali Shah
            </p>

            <p className="font-cinzel font-semibold text-[12px] leading-[1.4] tracking-[0.11em] uppercase mt-4 mb-0.5">
              24 April 2027
            </p>
            <p className="font-medium text-[12px] leading-[1.35] max-w-[280px] my-1">
              The Pearl Garden, Goa, India
            </p>

            <button
              type="button"
              onClick={handleReplay}
              className="mt-5 px-5 py-2 rounded-full bg-[#111c39]/80 border border-[#c6a46e]/60 text-[#fff8ec] font-cinzel text-[10px] tracking-[0.2em] uppercase hover:bg-[#111c39] transition cursor-pointer"
            >
              Replay Gateway ↺
            </button>
          </div>

          {/* Layer 4: Animated Scroll Indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-[4] bottom-4 left-1/2 flex flex-col items-center gap-1 text-[#fff8ec]"
            style={{
              opacity: ready ? 0.75 : 0,
              transform: ready ? "translate(-50%, 0)" : "translate(-50%, 8px)",
              transition: "opacity 0.7s 0.9s ease, transform 0.7s 0.9s ease",
            }}
          >
            <span className="pk-scroll-line block w-px h-[23px] bg-current" />
            <small className="font-jost font-medium text-[8px] leading-none tracking-[0.2em] uppercase">
              Scroll
            </small>
          </div>
        </header>
      </div>
    </section>
  );
}
