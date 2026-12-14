"use client";

import React, { useEffect, useState } from "react";
import SectionHeader from "./SectionHeader";
import inviteData from "../data/mughalInvite.json";

type Beat = "intro" | "screen1" | "screen2" | "embed";

export default function MughalWedding3D() {
  const [beat, setBeat] = useState<Beat>("intro");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [autoPlay, setAutoPlay] = useState(true);
  const [progress, setProgress] = useState(0);

  // 13.17s cinematic 3D timeline
  useEffect(() => {
    if (!autoPlay || beat === "embed") return;
    let raf = 0;
    const start = performance.now();
    const duration = inviteData.durationSeconds * 1000;

    const tick = (now: number) => {
      const elapsed = Math.min(now - start, duration);
      const p = elapsed / duration;
      setProgress(p);

      if (elapsed < 3800) {
        setBeat("intro");
      } else if (elapsed < 8500) {
        setBeat("screen1");
      } else {
        setBeat("screen2");
      }

      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoPlay, beat === "embed"]);

  const handleReplay = () => {
    setAutoPlay(false);
    setProgress(0);
    setBeat("intro");
    setTimeout(() => setAutoPlay(true), 20);
  };

  // Camera push-in (0 -> 4s)
  const pushFactor = Math.min(progress / 0.3, 1);
  const camZ = pushFactor * 55;
  const isBlurTransition = progress > 0.27 && progress < 0.33;

  return (
    <section className="w-full bg-[#1a1412] text-[#f7f1e7] border-b border-white/15">
      <SectionHeader
        number="03"
        title="MUGHAL ROYAL 3D INVITE"
        description="4-layer 3D Z-depth cutouts with 13.17s camera push-in, soft-focus transition & sequential invite"
        dark
      />

      <div className="py-12 px-4 flex flex-col items-center justify-center relative">
        {/* Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2 z-30">
          {(
            [
              { id: "intro", label: "01 Push-In", p: 0.15 },
              { id: "screen1", label: "02 Couple", p: 0.5 },
              { id: "screen2", label: "03 Date & Venue", p: 0.85 },
              { id: "embed", label: "Original Pin", p: 1 },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setProgress(b.p);
                setBeat(b.id);
              }}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                beat === b.id
                  ? "bg-[#d4af7a] text-[#1a1412] border-[#d4af7a]"
                  : "bg-black/40 text-[#f7f1e7]/80 border-white/20 hover:border-white/50"
              }`}
            >
              {b.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReplay}
            className="px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-[#f7f1e7] cursor-pointer"
          >
            Replay 13.17s ↺
          </button>
        </div>

        {beat === "embed" ? (
          <div className="w-full max-w-[600px] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.85)] border border-[#d4af7a]/30 bg-white">
            <iframe
              src="https://assets.pinterest.com/ext/embed.html?id=941111653407531531"
              height="1167"
              width="600"
              frameBorder="0"
              scrolling="no"
              className="w-full"
              title="Pinterest Wedding Invite"
            />
          </div>
        ) : (
          /* 9:16 4-Layer 3D Stage */
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
              const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
              setTilt({ x, y });
            }}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ perspective: "950px" }}
            className="relative w-full max-w-[400px] aspect-[9/16] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.85)] border border-[#d4af7a]/30 bg-[#1a1412]"
          >
            <div
              style={{
                transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) translateZ(${camZ}px)`,
                transformStyle: "preserve-3d",
                filter: isBlurTransition ? "blur(3px)" : "blur(0px)",
                transition: "filter 0.4s ease",
              }}
              className="relative w-full h-full"
            >
              {/* LAYER 0 (Deep Background, translateZ -70px): Sunset Sky & Palace */}
              <div
                style={{ transform: "translateZ(-70px) scale(1.12)" }}
                className="absolute inset-0 pointer-events-none"
              >
                <img
                  src="/img/mughal-scene.jpg"
                  alt="Sunset Palace Background"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* LAYER 1 (Midground, translateZ -15px): Couple & Terrace */}
              <div
                style={{
                  transform: "translateZ(-15px) scale(1.03)",
                  clipPath: "inset(58% 18% 0% 18%)",
                }}
                className="absolute inset-0 pointer-events-none"
              >
                <img
                  src="/img/mughal-scene.jpg"
                  alt="Seated Bride and Groom"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* LAYER 2 (Typography, translateZ 25px): Sequential Invite */}
              <div
                style={{ transform: "translateZ(25px)" }}
                className="absolute inset-x-10 top-[20%] bottom-[40%] flex flex-col items-center justify-center text-center text-[#3d291a] z-20 pointer-events-none drop-shadow-[0_1px_6px_rgba(255,244,230,0.8)]"
              >
                {/* Screen 1 */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                    beat === "screen1"
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-3"
                  }`}
                >
                  <span className="text-base text-[#6b492e] mb-1">
                    {inviteData.screen1.bismillah}
                  </span>
                  <p className="text-[8px] tracking-[0.2em] uppercase font-semibold">
                    {inviteData.screen1.intro}
                  </p>
                  <h3 className="mt-1.5 font-serif italic text-3xl text-[#4f321e]">
                    {inviteData.screen1.ceremony}
                  </h3>
                  <p className="mt-1 text-[7px] tracking-[0.18em] uppercase">
                    {inviteData.screen1.daughterLabel}
                  </p>
                  <p className="mt-2 font-serif text-lg font-bold tracking-wider">
                    {inviteData.screen1.bride}
                  </p>
                  <p className="text-[7px] tracking-[0.14em] uppercase opacity-85">
                    {inviteData.screen1.brideParents}
                  </p>
                  <p className="mt-2 font-serif text-lg font-bold tracking-wider">
                    {inviteData.screen1.groom}
                  </p>
                  <p className="text-[7px] tracking-[0.14em] uppercase opacity-85">
                    {inviteData.screen1.groomParents}
                  </p>
                </div>

                {/* Screen 2 */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                    beat === "screen2"
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-3"
                  }`}
                >
                  <p className="text-[10px] tracking-[0.24em] uppercase font-semibold">
                    {inviteData.screen2.day}
                  </p>
                  <p className="text-xs font-serif mt-0.5">
                    {inviteData.screen2.year}
                  </p>
                  <p className="text-5xl font-serif font-bold leading-none my-1 text-[#4f321e]">
                    {inviteData.screen2.date}
                  </p>
                  <p className="text-xs tracking-[0.22em] uppercase font-semibold">
                    {inviteData.screen2.month}
                  </p>
                  <p className="mt-2 text-sm font-serif font-semibold">
                    {inviteData.screen2.time}
                  </p>
                  <p className="mt-3 text-[8px] tracking-[0.2em] uppercase opacity-85">
                    {inviteData.screen2.venueLabel}
                  </p>
                  <p className="mt-0.5 text-[10px] font-serif font-bold tracking-wider">
                    {inviteData.screen2.venue}
                  </p>
                </div>
              </div>

              {/* LAYER 3 (Foreground, translateZ 65px): Mughal Arch, Pillars & Florals */}
              <div
                style={{
                  transform: "translateZ(65px) scale(0.95)",
                  maskImage:
                    "radial-gradient(ellipse 42% 48% at 50% 48%, transparent 72%, black 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 42% 48% at 50% 48%, transparent 72%, black 100%)",
                }}
                className="absolute inset-0 pointer-events-none z-30"
              >
                <img
                  src="/img/mughal-scene.jpg"
                  alt="Foreground Mughal Arch"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
