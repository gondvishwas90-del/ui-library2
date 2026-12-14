"use client";

import React, { useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import inviteData from "../data/mughalInvite.json";

type Beat = "intro" | "screen1" | "screen2";

function Scene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/mughal-scene.jpg");

  useFrame(({ camera, pointer }) => {
    const push = Math.min(progress / 0.3, 1);
    const targetZ = 7.4 - push * 1.9;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.25, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.18, 0.06);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[5.2, 9.2]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      <Sparkles
        count={45}
        scale={[4.5, 7, 2]}
        size={2}
        speed={0.3}
        color="#ffd580"
      />
    </>
  );
}

export default function MughalWedding3D() {
  const [beat, setBeat] = useState<Beat>("intro");
  const [autoPlay, setAutoPlay] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    let raf = 0;
    const start = performance.now();
    const duration = inviteData.durationSeconds * 1000;

    const tick = (now: number) => {
      const elapsed = Math.min(now - start, duration);
      const p = elapsed / duration;
      setProgress(p);

      if (elapsed < 3800) setBeat("intro");
      else if (elapsed < 8500) setBeat("screen1");
      else setBeat("screen2");

      if (elapsed < duration) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoPlay]);

  const handleReplay = () => {
    setAutoPlay(false);
    setProgress(0);
    setBeat("intro");
    setTimeout(() => setAutoPlay(true), 20);
  };

  return (
    <section className="w-full bg-[#120e0c] text-[#f7f1e7] border-b border-white/15">
      <SectionHeader
        number="03"
        title="MUGHAL ROYAL 3D INVITE"
        description="WebGL 3D camera push-in with photorealistic Mughal scene, golden particles & sequential invite"
        dark
      />

      <div className="py-10 px-4 flex flex-col items-center justify-center">
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
          {(
            [
              { id: "intro", label: "01 Push-In", p: 0.15 },
              { id: "screen1", label: "02 Couple", p: 0.5 },
              { id: "screen2", label: "03 Date & Venue", p: 0.85 },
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

        <div className="relative w-full max-w-[400px] aspect-[9/16] rounded-3xl overflow-hidden border border-[#d4af7a]/35 shadow-[0_30px_80px_rgba(0,0,0,0.85)] bg-[#1a1412]">
          <Canvas camera={{ position: [0, 0, 7.4], fov: 50 }}>
            <Scene3D progress={progress} />
          </Canvas>

          {/* Sequential Invitation Typography in Arch Sky Void */}
          <div className="absolute inset-x-10 top-[20%] bottom-[40%] flex flex-col items-center justify-center text-center text-[#3d291a] z-20 pointer-events-none drop-shadow-[0_1px_6px_rgba(255,244,230,0.85)]">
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
        </div>
      </div>
    </section>
  );
}
