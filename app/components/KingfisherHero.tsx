"use client";

import React, { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import kfData from "../data/kingfisherHero.json";

const REVEAL_AT = kfData.revealAt;

export default function KingfisherHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [revealed, setRevealed] = useState(false);

  const drawThumbnails = () => {
    const vid = videoRef.current;
    if (!vid || vid.videoWidth === 0) return;
    kfData.cards.forEach((card, idx) => {
      const cvs = canvasRefs.current[idx];
      if (!cvs) return;
      const ctx = cvs.getContext("2d");
      if (!ctx) return;
      const sx = card.crop.x * vid.videoWidth;
      const sy = card.crop.y * vid.videoHeight;
      const sw = card.crop.size * vid.videoWidth;
      const sh = card.crop.size * vid.videoHeight;
      try {
        ctx.drawImage(vid, sx, sy, sw, sh, 0, 0, cvs.width, cvs.height);
      } catch {
        // ignore if video not ready
      }
    });
  };

  const triggerReveal = () => {
    setRevealed(true);
    drawThumbnails();
  };

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      triggerReveal();
      return;
    }

    const fallbackTimer = setTimeout(triggerReveal, 9000);

    const onTimeUpdate = () => {
      if (vid.currentTime >= REVEAL_AT) {
        triggerReveal();
      }
    };

    vid.addEventListener("timeupdate", onTimeUpdate);
    vid.addEventListener("ended", triggerReveal);
    vid.addEventListener("error", triggerReveal);

    const startPlay = () => {
      vid.play().catch(() => triggerReveal());
    };

    if (vid.readyState >= 2) {
      startPlay();
    } else {
      vid.addEventListener("loadeddata", startPlay, { once: true });
    }

    return () => {
      clearTimeout(fallbackTimer);
      vid.removeEventListener("timeupdate", onTimeUpdate);
      vid.removeEventListener("ended", triggerReveal);
      vid.removeEventListener("error", triggerReveal);
      vid.removeEventListener("loadeddata", startPlay);
    };
  }, []);

  const handleReplay = () => {
    const vid = videoRef.current;
    setRevealed(false);
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => triggerReveal());
    }
  };

  return (
    <section
      className="w-full text-[#10201F]"
      style={{ backgroundColor: kfData.tokens.bg }}
    >
      <SectionHeader
        number="02"
        title="KINGFISHER — CINEMATIC PROMPT LIBRARY"
        description="Video-backed hero with mix-blend-mode typography, timed REVEAL_AT choreography & field notes"
      />

      {/* HERO (100svh) */}
      <div
        className="relative w-full min-h-[760px] h-[100svh] overflow-hidden flex flex-col justify-between px-4 sm:px-10 py-6"
        style={{ backgroundColor: kfData.tokens.bg }}
      >
        {/* Background Video */}
        <video
          ref={videoRef}
          src={kfData.videoUrl}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Giant Word Behind Bird */}
        <div
          style={{
            color: kfData.tokens.ghost,
            mixBlendMode: "darken",
            maskImage:
              "linear-gradient(180deg,#000 0%,#000 38%,rgba(0,0,0,.35) 62%,transparent 86%)",
            WebkitMaskImage:
              "linear-gradient(180deg,#000 0%,#000 38%,rgba(0,0,0,.35) 62%,transparent 86%)",
          }}
          className="pointer-events-none absolute inset-x-0 top-[13vh] text-center font-serif font-normal text-[22vw] md:text-[clamp(90px,17vw,300px)] leading-none tracking-tight select-none"
        >
          King<em className="italic">fisher</em>
        </div>

        {/* Legibility Overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(182,195,176,0.7) 0%, transparent 38%), linear-gradient(0deg, rgba(182,195,176,0.55) 0%, transparent 35%)",
          }}
        />

        {/* Nav */}
        <header
          className={`relative z-20 flex items-center justify-between transition-all duration-700 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-[#0E7C86] inline-block" />
            <span className="text-xs font-bold tracking-[0.22em] uppercase">
              {kfData.brand}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 font-mono text-[10px] tracking-[0.18em] uppercase text-[#2E3D3A]">
            {kfData.nav.map((item) => (
              <span key={item} className="cursor-pointer hover:text-[#10201F]">
                {item}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline font-mono text-[10px] tracking-[0.16em] uppercase cursor-pointer">
              SIGN IN
            </span>
            <button
              type="button"
              className="px-4 py-2 rounded-full bg-[#0F1D1C] text-[#E3E8DE] font-mono text-[10px] tracking-[0.16em] uppercase cursor-pointer hover:bg-[#172A28]"
            >
              GET ACCESS
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="relative z-20 my-auto pt-[38svh] md:pt-[76px] flex flex-col md:flex-row md:items-center justify-between gap-10">
          {/* Left Copy */}
          <div
            className={`max-w-[470px] transition-all duration-700 delay-150 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] uppercase text-[#2E3D3A]">
              <span className="w-7 h-px bg-[#10201F]/40" />
              <span>{kfData.hero.eyebrow}</span>
            </div>
            <h2 className="mt-4 font-serif text-[clamp(44px,5vw,76px)] leading-[0.95] tracking-tight">
              {kfData.hero.headlineStart}
              <em className="italic text-[#0E7C86]">
                {kfData.hero.headlineItalic}
              </em>
            </h2>
            <p className="mt-4 text-[15px] text-[#2E3D3A] leading-relaxed">
              {kfData.hero.lede}
            </p>
            <div className="mt-6 flex items-center gap-5">
              <button
                type="button"
                className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-gradient-to-r from-[#E8732A] to-[#F3A15E] text-[#10201F] text-xs font-bold tracking-wider uppercase shadow-lg cursor-pointer"
              >
                <span>{kfData.hero.ctaPrimary}</span>
                <span className="w-7 h-7 rounded-full bg-[#10201F] text-white flex items-center justify-center text-xs">
                  →
                </span>
              </button>
              <button
                type="button"
                className="text-xs font-semibold underline underline-offset-4 cursor-pointer"
              >
                {kfData.hero.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Right Cluster */}
          <div
            className={`w-full md:w-[min(400px,34vw)] flex flex-col gap-4 transition-all duration-700 delay-300 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Trust Row */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#0E7C86", "#E8732A", "#172A28", "#4E5E58"].map((c, i) => (
                  <span
                    key={i}
                    style={{ backgroundColor: c }}
                    className="w-7 h-7 rounded-full border-2 border-[#B6C3B0]"
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#2E3D3A]">
                1,200+ DESIGN ENGINEERS
              </span>
            </div>

            {/* Two Dark Cards */}
            <div className="grid grid-cols-2 gap-3.5 items-start">
              {kfData.cards.map((card, idx) => (
                <div
                  key={card.header}
                  className={`rounded-[20px] bg-[#0F1D1C] text-[#E3E8DE] p-3.5 shadow-2xl border border-white/10 ${
                    idx === 1 ? "md:translate-y-[18px]" : ""
                  }`}
                >
                  <p className="font-mono text-[9px] tracking-[0.18em] text-[#ADBAA7]">
                    {card.header}
                  </p>
                  <div className="mt-2.5 relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-[#0E7C86]/40 to-[#E8732A]/30">
                    <canvas
                      ref={(el) => {
                        canvasRefs.current[idx] = el;
                      }}
                      width={240}
                      height={240}
                      className={`w-full h-full object-cover transition-opacity duration-700 ${
                        revealed ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                      <p className="font-mono text-[8px] text-white/80">
                        {card.caption}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 font-serif text-xl">{card.stat}</p>
                  <div className="mt-2 flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8732A]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div
          className={`relative z-20 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-[#2E3D3A] transition-all duration-700 delay-500 ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span>
            {kfData.strip.species} ·{" "}
            <em className="font-serif italic normal-case text-sm text-[#10201F]">
              {kfData.strip.latin}
            </em>
          </span>
          <span className="hidden sm:inline">{kfData.strip.location}</span>
          <button
            type="button"
            onClick={handleReplay}
            className="px-3.5 py-1.5 rounded-full bg-white/40 backdrop-blur border border-[#10201F]/15 text-[#10201F] hover:bg-white/70 transition-colors cursor-pointer"
          >
            Replay ↺
          </button>
        </div>
      </div>

      {/* BELOW THE FOLD: WHY A KINGFISHER */}
      <div
        className="w-full px-4 sm:px-10 py-20 border-t border-[#10201F]/15"
        style={{
          background: `linear-gradient(180deg, ${kfData.tokens.bg} 0%, ${kfData.tokens.paper} 220px)`,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8 items-end mb-12">
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase">
                <span className="text-[#E8732A] font-bold">02</span>{" "}
                {kfData.fieldNotes.kicker}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(40px,5.2vw,78px)] leading-[0.98] tracking-tight">
                {kfData.fieldNotes.heading}
              </h2>
            </div>
            <p className="md:col-span-5 text-base text-[#2E3D3A] leading-relaxed">
              {kfData.fieldNotes.paragraph}
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-3 gap-4">
            {kfData.fieldNotes.notes.map((note, i) => (
              <div
                key={note.id}
                className={`rounded-[22px] p-6 border ${
                  note.dark
                    ? "bg-[#0F1D1C] text-[#E3E8DE] border-white/10 md:row-span-2 flex flex-col justify-between"
                    : "bg-white/45 text-[#10201F] border-[#10201F]/15"
                } ${i === 3 ? "md:col-span-2" : ""}`}
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-70">
                    NOTE {note.id} · {note.topic}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl sm:text-3xl">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-sm opacity-80 leading-relaxed">
                    {note.body}
                  </p>
                </div>
                {note.dark && (
                  <svg viewBox="0 0 260 80" className="w-full mt-8">
                    <path
                      d="M15 20 Q130 15 245 65"
                      fill="none"
                      stroke="#E8732A"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />
                    <text x="12" y="14" fill="#ADBAA7" fontSize="9" fontFamily="monospace">
                      PERCH
                    </text>
                    <text x="210" y="75" fill="#E8732A" fontSize="9" fontFamily="monospace">
                      ENTRY
                    </text>
                  </svg>
                )}
              </div>
            ))}
          </div>

          {/* Dark Stats Band */}
          <div className="mt-6 rounded-[22px] bg-[#0F1D1C] text-[#E3E8DE] p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {kfData.fieldNotes.stats.map((st, idx) => (
              <div key={st.label} className={idx > 0 ? "md:pl-6 pt-4 md:pt-0" : ""}>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#ADBAA7]">
                  {st.label}
                </p>
                <p
                  className={`mt-2 font-serif text-3xl ${
                    st.label === "STRIKE" ? "italic text-[#E8732A]" : ""
                  }`}
                >
                  {st.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
