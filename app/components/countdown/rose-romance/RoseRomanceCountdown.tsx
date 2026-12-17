"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./rose-countdown.css";
import {
  ROSE_COUNTDOWN_DATA,
  type RoseCountdownConfig,
} from "./roseCountdownData";
import FlipDigitTile from "./FlipDigitTile";
import RosePetalsLayer from "./RosePetalsLayer";

interface RoseRomanceCountdownProps {
  config?: RoseCountdownConfig;
}

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  done: boolean;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function computeRemaining(targetMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: pad2(Math.floor(diff / 86400000)),
    hours: pad2(Math.floor((diff % 86400000) / 3600000)),
    minutes: pad2(Math.floor((diff % 3600000) / 60000)),
    seconds: pad2(Math.floor((diff % 60000) / 1000)),
    done: diff === 0,
  };
}

export default function RoseRomanceCountdown({
  config = ROSE_COUNTDOWN_DATA,
}: RoseRomanceCountdownProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [revealed, setRevealed] = useState(Boolean(reduced));
  const [inView, setInView] = useState(true);

  const targetMs = new Date(config.targetIso).getTime();
  const [parts, setParts] = useState<CountdownParts>(() =>
    computeRemaining(targetMs)
  );

  // Off-screen animation pausing + one-shot reveal trigger
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const pauseObserver = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "300px 0px" }
    );
    pauseObserver.observe(el);

    if (reduced) {
      setRevealed(true);
      return () => pauseObserver.disconnect();
    }

    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          revealObserver.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    revealObserver.observe(el);

    return () => {
      pauseObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [reduced]);

  // Live 1-second tick
  useEffect(() => {
    setParts(computeRemaining(targetMs));
    const timer = setInterval(() => {
      setParts(computeRemaining(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs]);

  return (
    <section
      ref={sectionRef}
      aria-label="Countdown to our big day"
      className={`rcd-root rcd-backdrop relative isolate w-full overflow-x-clip px-3.5 ${
        !inView ? "rcd-paused" : ""
      }`}
      style={{ backgroundImage: `url(${config.assetBase}/paper.webp)` }}
    >
      {/* Centered 430px Warm Cream Parchment Column */}
      <div
        className="rcd-paper-col mx-auto flex w-full max-w-[430px] flex-col items-center px-[clamp(12px,4vw,22px)] py-12 text-center shadow-[0_0_0_1px_hsla(48,80%,76%,0.18),0_24px_60px_rgba(74,16,35,0.22)] sm:py-16"
        style={{ backgroundImage: `url(${config.assetBase}/paper.webp)` }}
      >
        <div className="relative mx-auto w-full max-w-[330px]">
          {/* Plane 0: Back Floating Petals & Blossoms */}
          <RosePetalsLayer layer="back" />

          {/* Plane 1: Blooming Floral Plaque + Percentage-Locked Split-Flap Tiles */}
          <motion.div
            initial={
              reduced
                ? { opacity: 1, scale: 1, rotate: 0 }
                : { opacity: 0, scale: 0.82, rotate: -3 }
            }
            animate={revealed ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{
              opacity: { duration: 1.0, ease: "easeOut" },
              scale: { duration: 1.4, ease: [0.2, 0.8, 0.25, 1.12] },
              rotate: { duration: 1.4, ease: [0.2, 0.8, 0.25, 1.12] },
            }}
            className="relative z-10 will-change-transform"
          >
            <div className="rcd-card-float relative aspect-[990/1083] w-full">
              <img
                src={`${config.assetBase}/frame.webp`}
                alt=""
                width={990}
                height={1083}
                className="pointer-events-none block h-full w-full select-none drop-shadow-[0_14px_20px_rgba(112,26,53,0.16)]"
                draggable={false}
              />

              {config.slots.map((slot) => (
                <FlipDigitTile
                  key={slot.key}
                  value={parts[slot.key]}
                  label={slot.label}
                  left={slot.left}
                  width={slot.width}
                  revealDelay={slot.delay}
                  inView={revealed}
                />
              ))}
            </div>
          </motion.div>

          {/* Plane 2: Front Falling Rose Petals & Blossoms */}
          <RosePetalsLayer layer="front" />
        </div>

        {parts.done && (
          <p className="rcd-font-script mt-5 text-[26px] leading-[1.3] text-[#8b2346]">
            {config.doneMessage}
          </p>
        )}
      </div>
    </section>
  );
}
