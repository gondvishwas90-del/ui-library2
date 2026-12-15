"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

const SPARKLE_POSITIONS = Array.from({ length: 16 }, (_, i) => ({
  left: `${8 + ((i * 53 + 11) % 84)}%`,
  top: `${8 + ((i * 37 + 19) % 76)}%`,
  delay: `${((i * 0.21) % 3).toFixed(2)}s`,
  duration: `${(2.2 + ((i * 0.33) % 2)).toFixed(2)}s`,
  size: `${7 + (i % 10)}px`,
}));

export default function PadmaPaperGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [cycle, setCycle] = useState(0);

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

  const sparkles = useMemo(() => SPARKLE_POSITIONS, []);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      setRemoved(true);
    }, 2400);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
  };

  const handleReplay = () => {
    setRemoved(false);
    setIsOpen(false);
    setCycle((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      className={`pp-root w-full bg-[#fdf0e6] text-[#3a1a3c] border-b border-[#c99a3d]/30 ${
        !inView ? "pp-paused" : ""
      }`}
    >
      <SectionHeader
        number="02"
        title="PADMA PAPER GATEWAY — EXACT STEP 1"
        description=""
      />

      {/* Phone-Responsive Centered Gateway & Revealed Hero Stage */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-[#fdf0e6]">
        <div className="relative w-full max-w-[1140px] h-[85vh] min-h-[620px] sm:rounded-2xl overflow-hidden bg-[#f7d9c4] shadow-[0_24px_80px_rgba(58,26,60,0.16)] border border-[#c99a3d]/30">
          {/* REVEALED PAPER-CUTOUT HERO (behind the plum doors) */}
          <div className="relative w-full h-full flex items-center justify-center bg-[#f7d9c4] overflow-hidden">
            {/* Desktop / Mobile Paper-Cutout Landscape */}
            <img
              src="/templates/padma-paper/media/hero-hd.webp"
              alt=""
              className="md:hidden absolute inset-0 w-full h-full object-cover object-bottom scale-[1.06] will-change-transform"
              style={{ transform: "translateZ(0) scale(1.06)" }}
            />
            <img
              src="/templates/padma-paper/media/hero-wide-hd.webp"
              alt=""
              className="hidden md:block absolute inset-0 w-full h-full object-cover object-bottom scale-[1.06] will-change-transform"
              style={{ transform: "translateZ(0) scale(1.06)" }}
            />

          {/* Mobile Corner Florals */}
          <img
            src="/templates/padma-paper/media/corner.webp"
            alt=""
            className="md:hidden pointer-events-none absolute -top-2 -left-4 w-36 h-36 object-contain"
          />
          <img
            src="/templates/padma-paper/media/corner.webp"
            alt=""
            className="md:hidden pointer-events-none absolute -top-2 -right-4 w-36 h-36 object-contain -scale-x-100"
          />

          {/* Hero Copy: SHUBH VIVAH / Rohan and Kavya / 6 MARCH 2027 */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 -translate-y-6">
            <div className="text-[0.85rem] md:text-[1rem] tracking-[0.34em] uppercase text-[#5b2a58]">
              SHUBH VIVAH
            </div>
            <h1 className="mt-2 italic font-normal leading-none text-[clamp(3.3rem,15vw,6.2rem)] md:text-[clamp(4.5rem,8vw,8rem)] text-[#3a1a3c]">
              Rohan
            </h1>
            <div className="my-1 text-[clamp(1.2rem,5vw,1.8rem)] md:text-[clamp(1.4rem,2.4vw,2.2rem)] tracking-[0.12em] text-[#5b2a58]">
              and
            </div>
            <h1 className="italic font-normal leading-none text-[clamp(3.3rem,15vw,6.2rem)] md:text-[clamp(4.5rem,8vw,8rem)] text-[#3a1a3c]">
              Kavya
            </h1>
            <div className="mt-4 text-[clamp(1rem,4.2vw,1.35rem)] md:text-[clamp(1.1rem,1.8vw,1.6rem)] tracking-[0.2em] uppercase text-[#5b2a58]">
              6 MARCH 2027
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="mt-6 px-5 py-2 rounded-full bg-[#3a1a3c]/90 text-[#fdf0e6] text-xs tracking-[0.2em] uppercase border border-[#c99a3d] hover:bg-[#3a1a3c] transition cursor-pointer"
            >
              Replay Gateway ↺
            </button>
          </div>

          {/* Scroll Down Cue */}
          <div className="pointer-events-none absolute bottom-5 inset-x-0 text-center text-[0.8rem] tracking-[0.3em] uppercase text-[#fdf0e6] drop-shadow">
            SCROLL DOWN
          </div>
        </div>

        {/* PADMA PAPER GATEWAY OVERLAY (#intro) */}
        {!removed && (
          <div
            key={cycle}
            aria-label="Opening cover"
            className={`pp-intro absolute inset-0 z-30 overflow-hidden ${
              isOpen ? "is-open opacity-0 pointer-events-none" : "opacity-100"
            }`}
            style={{
              background: "radial-gradient(120% 70% at 50% 40%, #fbe9dc, #f5cfb8)",
              transition: "opacity 0.7s ease 1.55s",
            }}
          >
            {/* Scene Behind Doors (.in-scene) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden"
              style={{
                opacity: isOpen ? 1 : 0,
                transition: "opacity 0.5s ease 0.25s",
              }}
            >
              <img
                src="/templates/padma-paper/media/hero-wide-hd.webp"
                alt=""
                className="w-full h-full object-cover object-bottom will-change-transform"
                style={{
                  transformOrigin: "50% 75%",
                  transform: isOpen ? "scale(1.16)" : "scale(1.02)",
                  transition: "transform 2.1s cubic-bezier(0.5, 0, 0.2, 1)",
                  willChange: "transform",
                }}
              />
            </div>

            {/* Left Plum Door */}
            <div className="pp-door-l absolute inset-y-0 left-0 w-1/2 z-[2] overflow-hidden">
              <img
                src="/templates/padma-paper/media/corner.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-[1vh] -left-[3%] w-[min(40vw,190px)] md:w-[min(18vw,260px)]"
                style={{
                  transformOrigin: "0 0",
                  animation: "pp-sway 5s ease-in-out infinite alternate",
                }}
              />
            </div>

            {/* Right Plum Door */}
            <div className="pp-door-r absolute inset-y-0 right-0 w-1/2 z-[2] overflow-hidden">
              <img
                src="/templates/padma-paper/media/corner.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-[1vh] -right-[3%] w-[min(40vw,190px)] md:w-[min(18vw,260px)] -scale-x-100"
                style={{
                  transformOrigin: "50% 0",
                  animation: "pp-sway 5s ease-in-out infinite alternate-reverse",
                }}
              />
            </div>

            {/* 16 Gold Star Sparkles (.in-spark) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[3]"
              style={{
                opacity: isOpen ? 0 : 1,
                transition: "opacity 0.4s ease",
              }}
            >
              {sparkles.map((sp, i) => (
                <i
                  key={i}
                  className="pp-spark absolute block"
                  style={{
                    left: sp.left,
                    top: sp.top,
                    width: sp.size,
                    height: sp.size,
                    animationDelay: sp.delay,
                    animationDuration: sp.duration,
                  }}
                />
              ))}
            </div>

            {/* Center Ganesha Medallion & Mantra (.in-inner) */}
            <div
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[58%] z-[4] flex flex-col items-center text-center px-6"
              style={{
                opacity: isOpen ? 0 : 1,
                transform: isOpen
                  ? "translateY(-58%) scale(0.92)"
                  : "translateY(-58%) scale(1)",
                transition: "opacity 0.45s ease, transform 0.6s ease",
              }}
            >
              <div
                aria-hidden="true"
                className="pp-sym relative w-[min(36vw,150px)] aspect-square rounded-full mb-1"
              />
              <p
                className="mt-4 font-devanagari text-[clamp(1.3rem,5.4vw,1.8rem)] md:text-[2rem] text-[#fdf0e6]"
                style={{ animation: "pp-rise 0.9s ease 0.55s backwards" }}
              >
                श्री गणेशाय नमः
              </p>
              <p
                className="mt-2 max-w-[440px] text-[clamp(1.05rem,4.6vw,1.45rem)] md:text-[1.5rem] leading-normal text-[#ecd4c6]"
                style={{ animation: "pp-rise 0.9s ease 0.85s backwards" }}
              >
                we cordially invite you to grace the auspicious occasion of the marriage of…
              </p>
            </div>

            {/* Tap to Open Button (#openBtn) */}
            <button
              type="button"
              onClick={handleOpen}
              aria-label="Open the invitation"
              className="pp-open-btn absolute left-1/2 bottom-[11%] z-[5] overflow-hidden rounded-full px-9 py-3.5 text-[1.25rem] tracking-[0.06em] cursor-pointer"
              style={{
                opacity: isOpen ? 0 : 1,
                scale: isOpen ? "0.92" : "1",
                transition: "opacity 0.4s ease, scale 0.5s ease",
              }}
            >
              <span className="relative z-10">Tap to open</span>
            </button>
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
