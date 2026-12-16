"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const STAGE_ASPECT = 1088 / 1936; // 0.561983 portrait cutout lock

const TIMELINE = {
  unsealDuration: 0.68,
  flapAt: 0.28,
  flapDuration: 1.25,
  bouquetAt: 0.58,
  bouquetDuration: 1.85,
  wreathAt: 1.32,
  wreathDuration: 1.55,
  dollyDuration: 3.45,
  revealAt: 2.55,
  unmountAt: 3.7,
};

export default function BloomGardenGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [inView, setInView] = useState(true);
  const [triggered, setTriggered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [gateGone, setGateGone] = useState(false);
  const [cycle, setCycle] = useState(0);

  // Pause CSS animations & petal canvas loop when scrolled out of view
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

  // Procedural falling blush petals matching setupPetalCanvas()
  useEffect(() => {
    if (!inView) return;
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
  }, [inView]);

  const handleOpen = () => {
    if (triggered || isOpen) return;
    clearTimers();
    setTriggered(true);
    timersRef.current.push(
      setTimeout(() => setIsOpen(true), TIMELINE.revealAt * 1000),
      setTimeout(() => setGateGone(true), TIMELINE.unmountAt * 1000)
    );
  };

  const handleReplay = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur();
    clearTimers();
    setIsOpen(false);
    setGateGone(false);
    setTriggered(false);
    setCycle((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      className={`bg-root w-full bg-[#fbf4ef] text-[#4a4038] border-b border-[#c98b9b]/30 ${
        isOpen ? "is-open" : ""
      } ${!inView ? "bg-paused" : ""}`}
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
      {/* SVG Ornament Defs */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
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
        title="BLOOM GARDEN GATEWAY — PURE 3D CODE"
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
            transition: "opacity 1s ease 0.12s",
          }}
        >
          {/* Crisp 2x Upscaled Hero Background */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <img
              src="/templates/bloom-garden/img/hero-poster-hd.jpg"
              alt=""
              className="bg-ken-burns absolute inset-0 w-full h-full object-cover will-change-transform"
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

        {/* PURE 3D CODE ENVELOPE & FLORAL BLOOM GATEWAY OVERLAY */}
        <AnimatePresence>
          {!gateGone && (
            <motion.section
              key={`bg-gate-${cycle}`}
              aria-label="Open the invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: isOpen ? 0 : 1 }}
              exit={{ opacity: 0, transition: { duration: 0.45 } }}
              transition={{ duration: 0.85, ease: "easeInOut" }}
              className={`absolute inset-0 z-30 flex items-center justify-center ${
                isOpen ? "pointer-events-none" : ""
              }`}
              style={{
                background:
                  "radial-gradient(ellipse at 50% 42%, #fffaf6 0%, #fbf4ef 52%, color-mix(in srgb, #c98b9b 22%, #fbf4ef) 100%)",
              }}
            >
              {/* Centered Portrait 3D Stage */}
              <div className="relative w-full max-w-[440px] h-full md:h-[90%] md:rounded-2xl overflow-hidden isolate shadow-[0_26px_60px_-20px_rgba(120,90,95,0.45)] border border-[#c98b9b]/25 bg-[#fbf4ef] [container-type:size]">
                {/* Aspect-Locked 1088x1936 3D Envelope Stage */}
                <motion.div
                  className="absolute left-1/2 top-1/2 will-change-transform"
                  style={{
                    width: `max(100cqw, calc(100cqh * ${STAGE_ASPECT}))`,
                    aspectRatio: `${STAGE_ASPECT} / 1`,
                    x: "-50%",
                    y: "-50%",
                    transformOrigin: "50% 48%",
                    perspective: 1400,
                    perspectiveOrigin: "50% 44%",
                    transformStyle: "preserve-3d",
                  }}
                  initial={{ scale: 1, opacity: 1 }}
                  animate={
                    triggered
                      ? {
                          scale: [1, 1.03, 1.38, 1.92],
                          opacity: [1, 1, 0.96, 0],
                        }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{
                    duration: triggered ? TIMELINE.dollyDuration : 0.4,
                    times: triggered ? [0, 0.3, 0.72, 1] : undefined,
                    ease: [0.42, 0, 0.2, 1],
                  }}
                >
                  {/* 1. Silk Table Backdrop & Textured Inner Envelope Lining */}
                  <img
                    src="/templates/bloom-garden/cutouts/silk-bg-hd.webp"
                    alt=""
                    className="absolute inset-0 h-full w-full will-change-transform"
                    style={{ transform: "translateZ(0)" }}
                  />

                  {/* 2. Tucked Cream Linen Invitation Card (glides up inside pocket as flap opens) */}
                  <motion.div
                    className="pointer-events-none absolute rounded-sm border border-[#d4b0a2]/45 shadow-[0_8px_24px_rgba(92,62,54,0.12)]"
                    style={{
                      left: "12.5%",
                      top: "33.5%",
                      width: "75%",
                      height: "31%",
                      zIndex: 1,
                      background:
                        "linear-gradient(175deg, #fffdf9 0%, #fbf3ec 55%, #f5e6dc 100%)",
                    }}
                    initial={{ y: "14%", opacity: 0.9 }}
                    animate={
                      triggered
                        ? { y: ["14%", "-16%", "-28%"], opacity: [0.9, 1, 0.95] }
                        : { y: "14%", opacity: 0.9 }
                    }
                    transition={{
                      delay: triggered ? 0.52 : 0,
                      duration: triggered ? 1.85 : 0,
                      times: [0, 0.45, 1],
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="absolute inset-2.5 border border-[#c98b9b]/25 flex flex-col items-center justify-start pt-4 text-center">
                      <span className="font-jost text-[8px] tracking-[0.26em] uppercase text-[#a67682]">
                        Wedding Invitation
                      </span>
                    </div>
                  </motion.div>

                  {/* 3. Lush Floral Bouquet Emerging from Inside the Envelope Pocket */}
                  <motion.img
                    src="/templates/bloom-garden/cutouts/bouquet-hd.webp"
                    alt=""
                    className="pointer-events-none absolute max-w-none will-change-transform"
                    style={{
                      left: "6%",
                      top: "27%",
                      width: "88%",
                      height: "39.2%",
                      zIndex: 2,
                      transformOrigin: "50% 80%",
                    }}
                    initial={{ y: "26%", scale: 0.68, opacity: 0 }}
                    animate={
                      triggered
                        ? {
                            y: ["26%", "-6%", "-18%"],
                            scale: [0.68, 1.04, 1.24],
                            opacity: [0, 1, 1],
                          }
                        : { y: "26%", scale: 0.68, opacity: 0 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.bouquetAt : 0,
                      duration: triggered ? TIMELINE.bouquetDuration : 0,
                      times: [0, 0.48, 1],
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />

                  {/* 4. Blush Textured Envelope Front Pocket (covers lower bouquet & card naturally) */}
                  <img
                    src="/templates/bloom-garden/cutouts/envelope-pocket-hd.webp"
                    alt=""
                    className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
                    style={{ zIndex: 3, transform: "translateZ(0)" }}
                  />

                  {/* 5. 3D Double-Sided Triangular Envelope Flap (hinges open +170deg around top edge) */}
                  <motion.div
                    className="pointer-events-none absolute will-change-transform"
                    style={{
                      left: "6.801%",
                      top: "31.25%",
                      width: "87.960%",
                      height: "27.324%",
                      zIndex: 4,
                      transformOrigin: "center top",
                      transformStyle: "preserve-3d",
                    }}
                    initial={{ rotateX: 0 }}
                    animate={
                      triggered
                        ? { rotateX: [0, 88, 170] }
                        : { rotateX: 0 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.flapAt : 0,
                      duration: triggered ? TIMELINE.flapDuration : 0,
                      times: [0, 0.42, 1],
                      ease: [0.38, 0.04, 0.22, 1],
                    }}
                  >
                    {/* Flap Outer Front Face */}
                    <img
                      src="/templates/bloom-garden/cutouts/envelope-flap-hd.webp"
                      alt=""
                      className="absolute inset-0 h-full w-full"
                      style={{ backfaceVisibility: "hidden" }}
                    />
                    {/* Flap Inner Lining Backface (visible once rotateX passes 90deg) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        transform: "rotateX(180deg)",
                        backfaceVisibility: "hidden",
                        clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)",
                        background:
                          "linear-gradient(180deg, #ebd2c5 0%, #f3e0d6 55%, #f8ece5 100%)",
                        boxShadow: "inset 0 12px 24px rgba(120,76,62,0.12)",
                      }}
                    />
                  </motion.div>

                  {/* 6. Sunlit Cream Floral Portal Glow & Wreath Parting (bridges envelope to Hero) */}
                  <motion.div
                    className="pointer-events-none absolute inset-0 will-change-transform"
                    style={{
                      zIndex: 5,
                      background:
                        "radial-gradient(circle at 50% 46%, rgba(255,252,247,0.96) 0%, rgba(251,244,239,0.72) 34%, rgba(244,225,220,0.22) 64%, transparent 88%)",
                    }}
                    initial={{ opacity: 0, scale: 0.55 }}
                    animate={
                      triggered
                        ? { opacity: [0, 0.85, 1], scale: [0.55, 1, 1.35] }
                        : { opacity: 0, scale: 0.55 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.wreathAt : 0,
                      duration: triggered ? TIMELINE.wreathDuration : 0,
                      times: [0, 0.45, 1],
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />

                  {/* 7. Left & Right Blooming Rose Garlands Framing the Sunlit Opening */}
                  <motion.img
                    src="/templates/bloom-garden/cutouts/flora-left-hd.webp"
                    alt=""
                    className="pointer-events-none absolute max-w-none object-cover will-change-transform"
                    style={{
                      left: "-6%",
                      top: "8%",
                      width: "54%",
                      height: "84%",
                      zIndex: 6,
                      transformOrigin: "left center",
                    }}
                    initial={{ x: "-38%", scale: 0.82, opacity: 0 }}
                    animate={
                      triggered
                        ? {
                            x: ["-38%", "-2%", "-22%"],
                            scale: [0.82, 1.02, 1.18],
                            opacity: [0, 1, 0.95],
                          }
                        : { x: "-38%", scale: 0.82, opacity: 0 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.wreathAt : 0,
                      duration: triggered ? TIMELINE.wreathDuration : 0,
                      times: [0, 0.48, 1],
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                  <motion.img
                    src="/templates/bloom-garden/cutouts/flora-right-hd.webp"
                    alt=""
                    className="pointer-events-none absolute max-w-none object-cover will-change-transform"
                    style={{
                      right: "-6%",
                      top: "8%",
                      width: "54%",
                      height: "84%",
                      zIndex: 6,
                      transformOrigin: "right center",
                    }}
                    initial={{ x: "38%", scale: 0.82, opacity: 0 }}
                    animate={
                      triggered
                        ? {
                            x: ["38%", "2%", "22%"],
                            scale: [0.82, 1.02, 1.18],
                            opacity: [0, 1, 0.95],
                          }
                        : { x: "38%", scale: 0.82, opacity: 0 }
                    }
                    transition={{
                      delay: triggered ? TIMELINE.wreathAt : 0,
                      duration: triggered ? TIMELINE.wreathDuration : 0,
                      times: [0, 0.48, 1],
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />

                  {/* 8. Ambient Champagne Halo Behind Botanical Wax Seal (idle only) */}
                  {!triggered && (
                    <div
                      aria-hidden="true"
                      className="bg-seal-glow pointer-events-none absolute rounded-full"
                      style={{
                        left: "49.724%",
                        top: "57.593%",
                        width: "30%",
                        aspectRatio: "1 / 1",
                        zIndex: 6,
                      }}
                    />
                  )}

                  {/* 9. Botanical Gold Wax Seal (unseals & lifts off in 3D) */}
                  <motion.img
                    src="/templates/bloom-garden/cutouts/wax-seal-hd.webp"
                    alt=""
                    className="pointer-events-none absolute max-w-none will-change-transform"
                    style={{
                      left: "37.776%",
                      top: "50.878%",
                      width: "23.897%",
                      height: "13.430%",
                      zIndex: 7,
                      transformOrigin: "center center",
                      filter: "drop-shadow(0 8px 16px rgba(84, 54, 42, 0.25))",
                    }}
                    initial={{ scale: 1, y: "0%", rotateZ: 0, opacity: 1 }}
                    animate={
                      triggered
                        ? {
                            scale: [1, 1.16, 0.5],
                            y: ["0%", "-14%", "-56%"],
                            rotateZ: [0, -7, -18],
                            opacity: [1, 1, 0],
                          }
                        : { scale: 1, y: "0%", rotateZ: 0, opacity: 1 }
                    }
                    transition={{
                      duration: triggered ? TIMELINE.unsealDuration : 0,
                      times: [0, 0.36, 1],
                      ease: "easeOut",
                    }}
                  />

                  {/* 10. Optical Champagne-Gold Starburst Flare on Seal Break */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full will-change-transform"
                    style={{
                      left: "49.724%",
                      top: "57.593%",
                      width: "26%",
                      aspectRatio: "1 / 1",
                      zIndex: 7,
                      x: "-50%",
                      y: "-50%",
                      background:
                        "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,246,226,0.9) 24%, rgba(235,198,148,0.45) 54%, transparent 74%)",
                    }}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={
                      triggered
                        ? { scale: [0.35, 2.15, 3.2], opacity: [0, 0.94, 0] }
                        : { scale: 0.3, opacity: 0 }
                    }
                    transition={{
                      duration: triggered ? 0.9 : 0,
                      times: [0, 0.32, 1],
                      ease: "easeOut",
                    }}
                  />
                </motion.div>

                {/* Fullscreen Native Button Trigger + "You're Invited / Tap to open" Cue */}
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open the Bloom Garden invitation"
                  className={`absolute inset-0 z-[8] w-full h-full border-0 flex flex-col items-center justify-end pb-10 px-6 bg-transparent text-center cursor-pointer transition-all duration-400 ${
                    triggered || isOpen
                      ? "opacity-0 invisible pointer-events-none"
                      : "opacity-100 visible"
                  }`}
                >
                  <span className="font-forum text-[clamp(1.15rem,4.6vw,1.55rem)] tracking-[0.14em] text-[#4a4038] bg-[#fffaf6]/85 backdrop-blur-sm px-5 py-1 rounded-full shadow-[0_8px_24px_rgba(120,90,95,0.14)] border border-[#c98b9b]/20">
                    You&apos;re Invited
                  </span>
                  <span className="bg-hint-sub mt-2 font-jost text-[0.7rem] tracking-[0.3em] uppercase text-[#8f4f60] font-semibold">
                    Tap to open
                  </span>
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
