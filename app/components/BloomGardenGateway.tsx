"use client";

import React, { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

export default function BloomGardenGateway() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Procedural falling blush petals matching setupPetalCanvas()
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = window.innerWidth <= 768;
    const count = isMobile ? 20 : 44;
    const petals = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * (canvas.clientWidth || 1140),
      y: Math.random() * (canvas.clientHeight || 760),
      r: 5 + Math.random() * 8,
      speedY: 0.45 + Math.random() * 0.65,
      swayAmp: 12 + Math.random() * 26,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      alpha: 0.22 + Math.random() * 0.4,
      rose: i % 3 !== 0,
    }));

    let lastTime = 0;
    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (time - lastTime < 33) return;
      lastTime = time;
      const w = canvas.clientWidth || 1140;
      const h = canvas.clientHeight || 760;
      ctx.clearRect(0, 0, w, h);

      for (const p of petals) {
        p.y += p.speedY * 1.4;
        p.rot += p.rotSpeed;
        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        const px = p.x + Math.sin(time * 0.001 + p.phase) * p.swayAmp;

        ctx.save();
        ctx.translate(px, p.y);
        ctx.rotate(p.rot);
        const grad = ctx.createLinearGradient(0, -p.r, 0, p.r);
        const rgb = p.rose ? "201,139,155" : "176,122,106";
        grad.addColorStop(0, `rgba(${rgb},${p.alpha})`);
        grad.addColorStop(1, `rgba(${rgb},${p.alpha * 0.4})`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -p.r);
        ctx.bezierCurveTo(p.r * 0.85, -p.r * 0.2, p.r * 0.6, p.r * 0.85, 0, p.r);
        ctx.bezierCurveTo(-p.r * 0.6, p.r * 0.85, -p.r * 0.85, -p.r * 0.2, 0, -p.r);
        ctx.fill();
        ctx.restore();
      }
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const openInvitation = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsOpen(true);
  };

  const handleOpen = () => {
    if (playing || isOpen) return;
    setPlaying(true);
    const vid = videoRef.current;
    if (!vid) {
      openInvitation();
      return;
    }
    vid.currentTime = 0;
    vid.muted = true;
    const onEnded = () => openInvitation();
    vid.addEventListener("ended", onEnded, { once: true });
    timerRef.current = setTimeout(openInvitation, 5550);
    vid.play().catch(() => openInvitation());
  };

  const handleReplay = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsOpen(false);
    setPlaying(false);
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
      vid.load();
    }
  };

  return (
    <section
      className={`bg-root w-full bg-[#fbf4ef] text-[#4a4038] border-b border-[#c98b9b]/30 ${
        isOpen ? "is-open" : ""
      }`}
      style={{
        backgroundImage: `
          radial-gradient(circle at 16% 8%, color-mix(in srgb, #c98b9b 16%, transparent) 0%, transparent 44%),
          radial-gradient(circle at 86% 88%, color-mix(in srgb, #f4e9e2 60%, transparent) 0%, transparent 48%),
          url("/templates/bloom-garden/img/section-pattern.webp")
        `,
        backgroundSize: "auto, auto, 520px 520px",
        backgroundBlendMode: "multiply, normal, soft-light",
      }}
    >
      {/* SVG Ornament Defs + Unsharp Clarity Filter */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="bg-sharpen">
            <feConvolveMatrix
              order="3"
              kernelMatrix="0 -0.25 0 -0.25 2 -0.25 0 -0.25 0"
              preserveAlpha="true"
            />
          </filter>
          <linearGradient id="bgGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d9a7b3" />
            <stop offset="50%" stopColor="#c98b9b" />
            <stop offset="100%" stopColor="#8a9a6f" />
          </linearGradient>
          <symbol id="bgDivider" viewBox="0 0 260 26">
            <path d="M6 13H110M254 13H150" stroke="url(#bgGold)" strokeWidth="1.2" />
            <circle cx="130" cy="13" r="6" fill="url(#bgGold)" />
            <circle cx="130" cy="13" r="2.2" fill="#fff" opacity="0.85" />
            <circle cx="116" cy="13" r="1.8" fill="url(#bgGold)" />
            <circle cx="144" cy="13" r="1.8" fill="url(#bgGold)" />
          </symbol>
          <symbol id="bgSprig" viewBox="0 0 120 120">
            <path d="M16 104 Q48 64 98 18" fill="none" stroke="url(#bgGold)" strokeWidth="1.4" opacity="0.72" />
            <ellipse cx="44" cy="70" rx="10" ry="4" transform="rotate(-35 44 70)" fill="url(#bgGold)" opacity="0.72" />
            <ellipse cx="64" cy="52" rx="10" ry="4" transform="rotate(-35 64 52)" fill="url(#bgGold)" opacity="0.72" />
            <circle cx="98" cy="18" r="3" fill="url(#bgGold)" />
          </symbol>
        </defs>
      </svg>

      <SectionHeader
        number="04"
        title="BLOOM GARDEN GATEWAY — CRISP HD STEP 1"
        description=""
      />

      {/* Centered 1140px Shell with Crisp Falling Petals */}
      <div className="relative w-full h-[85vh] min-h-[650px] md:min-h-[780px] overflow-hidden flex justify-center">
        {/* Falling Petals Canvas */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* REVEALED HERO (#hero inside max-w-[1140px]) */}
        <main
          aria-hidden={!isOpen}
          className="relative w-full max-w-[1140px] h-full bg-[#fbf4ef] shadow-[0_0_80px_rgba(0,0,0,0.35)] overflow-hidden"
          style={{
            opacity: isOpen ? 1 : 0,
            transition: "opacity 1s ease 0.2s",
          }}
        >
          {/* Crisp 2x Upscaled Hero Background (no 720p blur overlay) */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <img
              src="/templates/bloom-garden/img/hero-poster-hd.jpg"
              alt=""
              className="bg-ken-burns absolute inset-0 w-full h-full object-cover"
              style={{ willChange: "transform" }}
            />
            {/* .hero-veil */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(60,44,50,0.32) 0%, rgba(60,44,50,0.42) 40%, rgba(43,31,36,0.5) 100%)",
              }}
            />
          </div>

          {/* 4 Corner Sprigs */}
          <svg className="pointer-events-none absolute top-4 left-4 w-20 h-20 opacity-35" aria-hidden="true">
            <use href="#bgSprig" />
          </svg>
          <svg className="pointer-events-none absolute top-4 right-4 w-20 h-20 opacity-35 -scale-x-100" aria-hidden="true">
            <use href="#bgSprig" />
          </svg>
          <svg className="pointer-events-none absolute bottom-4 left-4 w-20 h-20 opacity-35 -scale-y-100" aria-hidden="true">
            <use href="#bgSprig" />
          </svg>
          <svg className="pointer-events-none absolute bottom-4 right-4 w-20 h-20 opacity-35 scale-x-[-1] scale-y-[-1]" aria-hidden="true">
            <use href="#bgSprig" />
          </svg>

          {/* Hero Copy (Elina & David) */}
          <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6">
            <p className="font-jost text-[0.7rem] tracking-[0.26em] uppercase text-white/85">
              We are honoured to welcome you to the wedding of
            </p>

            <h1
              className="mt-4 flex flex-col items-center font-forum font-medium text-white"
              style={{ textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}
            >
              <span className="bg-name-wipe bg-name-1 font-forum text-[min(56px,15vw)] md:text-[clamp(62px,5.5vw,88px)] leading-[0.92] tracking-[0.04em]">
                Elina
              </span>
              <span className="bg-name-wipe bg-name-amp italic font-normal text-[26px] md:text-[32px] text-[#d3a0ad] my-1">
                &amp;
              </span>
              <span className="bg-name-wipe bg-name-2 font-forum text-[min(56px,15vw)] md:text-[clamp(62px,5.5vw,88px)] leading-[0.92] tracking-[0.04em]">
                David
              </span>
            </h1>

            <svg className="w-64 h-6 my-4" aria-hidden="true">
              <use href="#bgDivider" />
            </svg>

            <p className="text-[clamp(0.86rem,2.9vw,1.04rem)] tracking-[0.04em] text-white/82">
              Daughter of Mr. Laurent Roche &amp; Mrs. Camille Roche
            </p>
            <p className="mt-1 text-[clamp(0.86rem,2.9vw,1.04rem)] tracking-[0.04em] text-white/82">
              Son of Mr. Thomas Bennett &amp; Mrs. Anna Bennett
            </p>

            <p className="mt-4 font-jost text-[0.76rem] md:text-[15px] tracking-[0.22em] uppercase text-white/80">
              Mairie du 19ème arrondissement, Paris
            </p>

            <button
              type="button"
              onClick={handleReplay}
              className="mt-5 px-5 py-2 rounded-full bg-[#fbf5f1] border border-[#c98b9b]/45 text-[#c98b9b] font-jost text-[0.65rem] tracking-[0.24em] uppercase shadow-lg hover:bg-white transition cursor-pointer"
            >
              Scroll to RSVP · Replay ↺
            </button>
          </div>

          {/* Scroll Cue */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-white">
            <span className="font-jost text-[0.6rem] tracking-[0.3em] uppercase opacity-75">
              Scroll
            </span>
            <span className="bg-scroll-dot block w-px h-8 bg-gradient-to-b from-white to-transparent" />
          </div>
        </main>

        {/* CRISP GATEWAY ENVELOPE OVERLAY (#intro) */}
        <section
          role="button"
          tabIndex={0}
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleOpen();
          }}
          aria-label="Open the invitation"
          className={`absolute inset-0 z-30 flex items-center justify-center cursor-pointer transition-all duration-700 ${
            isOpen ? "opacity-0 invisible pointer-events-none" : "opacity-100 visible"
          }`}
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, #fffaf6 0%, #fbf4ef 52%, color-mix(in srgb, #c98b9b 22%, #fbf4ef) 100%)",
          }}
        >
          {/* Crisp Framed Portrait Container (Prevents 3x Desktop Stretch & Removes CPU Blur Filter) */}
          <div className="relative w-full max-w-[440px] h-full md:h-[90%] md:rounded-2xl overflow-hidden shadow-[0_26px_60px_-20px_rgba(120,90,95,0.45)] border border-[#c98b9b]/25 bg-[#fbf4ef]">
            <video
              ref={videoRef}
              playsInline
              muted
              preload="auto"
              poster="/templates/bloom-garden/img/envolope1-hd.webp"
              aria-hidden="true"
              className="w-full h-full object-cover"
              style={{ transform: "translateZ(0)" }}
              src="/templates/bloom-garden/video/intro_processed.mp4"
            />

            {/* "You're Invited / TAP TO OPEN" Hint (cleanly hides on click) */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-10 flex flex-col items-center text-center transition-opacity duration-400 ${
                playing || isOpen ? "opacity-0" : "opacity-100"
              }`}
            >
              <p className="font-forum text-[clamp(1.15rem,4.6vw,1.55rem)] tracking-[0.14em] text-[#4a4038] bg-[#fffaf6]/80 backdrop-blur-sm px-5 py-1 rounded-full">
                You&apos;re Invited
              </p>
              <p className="bg-hint-sub mt-2 font-jost text-[0.7rem] tracking-[0.3em] uppercase text-[#c98b9b] font-semibold">
                Tap to open
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
