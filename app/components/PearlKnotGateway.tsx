"use client";

import React, { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

export default function PearlKnotGateway() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fallbackRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [triggered, setTriggered] = useState(false);
  const [ready, setReady] = useState(false);

  const revealHero = () => {
    if (fallbackRef.current) {
      clearTimeout(fallbackRef.current);
      fallbackRef.current = null;
    }
    const vid = videoRef.current;
    if (vid && vid.duration && !Number.isNaN(vid.duration)) {
      vid.pause();
      try {
        vid.currentTime = Math.max(0, vid.duration - 0.05);
      } catch {
        // ignore seek errors
      }
    }
    setReady(true);
  };

  useEffect(() => {
    return () => {
      if (fallbackRef.current) clearTimeout(fallbackRef.current);
    };
  }, []);

  const handleUntie = () => {
    if (triggered) return;
    setTriggered(true);
    const vid = videoRef.current;
    if (!vid) {
      revealHero();
      return;
    }
    vid.currentTime = 0;
    vid.muted = true;

    const onEnded = () => revealHero();
    vid.addEventListener("ended", onEnded, { once: true });
    fallbackRef.current = setTimeout(revealHero, 9000);

    vid.play().catch(() => revealHero());
  };

  const handleReplay = () => {
    if (fallbackRef.current) clearTimeout(fallbackRef.current);
    setReady(false);
    setTriggered(false);
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
      vid.load();
    }
  };

  return (
    <section className="pk-root w-full bg-[#0b1530] text-[#fff8ec] border-b border-[#c6a46e]/25">
      <SectionHeader
        number="03"
        title="PEARL KNOT GATEWAY — EXACT STEP 1"
        description=""
        dark
      />

      {/* Phone-Responsive Crisp Portrait Shell (max-w-[460px] on desktop so 720x1280 video stays razor sharp, w-full on mobile) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-gradient-to-b from-[#0b1530] via-[#101b38] to-[#0b1530]">
        <header
          aria-label="Wedding invitation opening"
          className="relative w-full max-w-[460px] h-[85vh] min-h-[650px] sm:rounded-2xl overflow-hidden isolate bg-[#101b38] shadow-[0_0_80px_rgba(0,0,0,0.6)] border border-[#c6a46e]/20"
        >
          {/* Layer -3: Night Mandap Backdrop Poster */}
          <img
            src="/templates/pearl-knot/img/intro-knot-end-night.webp"
            alt=""
            className="absolute inset-0 -z-[3] w-full h-full object-cover"
          />

          {/* Layer -2: Intro Video (Brooch Glow -> Ribbon Untie -> 3D Inward Gate Swing -> Mandap Dolly) */}
          <video
            ref={videoRef}
            playsInline
            muted
            preload="auto"
            poster="/templates/pearl-knot/img/intro-knot-tied.webp"
            aria-hidden="true"
            className="absolute inset-0 -z-[2] w-full h-full object-cover bg-[#f5eadc]"
          >
            <source src="/templates/pearl-knot/video/pearl-knot-intro.mp4" type="video/mp4" />
          </video>

          {/* Layer -1: Hero Glow Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-[1]"
            style={{
              background:
                "linear-gradient(180deg, transparent 6%, transparent 19%, rgba(255,248,236,0.1) 42%, rgba(7,15,38,0.18) 100%)",
              opacity: ready ? 1 : 0,
              transition: "opacity 1.1s ease",
            }}
          />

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
            <span
              className="font-cinzel font-medium text-[10px] leading-none tracking-[0.14em] uppercase px-[18px] py-[10px] rounded-full text-[#493a37] border border-[#755134]/25 bg-[#fffaf4]/82 backdrop-blur-[8px] shadow-[0_7px_24px_rgba(86,56,35,0.12)]"
            >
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
                "opacity 1.15s 0.18s ease, transform 1.15s 0.18s cubic-bezier(0.2, 0.8, 0.2, 1)",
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

            <span aria-hidden="true" className="text-[13px] my-[12px] mb-[8px] text-[#c6a46e]">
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
              transform: ready
                ? "translate(-50%, 0)"
                : "translate(-50%, 8px)",
              transition: "opacity 0.7s 1s ease, transform 0.7s 1s ease",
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
