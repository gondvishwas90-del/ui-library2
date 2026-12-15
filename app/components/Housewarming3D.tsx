"use client";

import React, { useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import hwData from "../data/housewarmingInvite.json";

type SceneBeat = "scene1" | "scene2" | "scene3";

function HousewarmingScene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/housewarming-scene.jpg");

  useFrame(({ camera, pointer, clock }) => {
    const t = clock.getElapsedTime();
    const push = Math.min(progress / 0.25, 1);
    const targetZ = 7.4 - push * 1.8 + Math.sin(t * 0.55) * 0.08;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      pointer.x * 0.35 + Math.sin(t * 0.35) * 0.06,
      0.06
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      pointer.y * 0.24 + Math.cos(t * 0.4) * 0.04,
      0.06
    );
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#fff6e6" />
      <pointLight position={[0, 1.5, 3.5]} intensity={2.2} color="#ffd580" distance={10} />
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[5.2, 9.2]} />
        <meshStandardMaterial map={texture} roughness={0.7} metalness={0.05} />
      </mesh>
      <Sparkles
        count={55}
        scale={[4.8, 7.5, 2.5]}
        size={2.2}
        speed={0.3}
        color="#f5c26b"
      />
    </>
  );
}

export default function Housewarming3D() {
  const [beat, setBeat] = useState<SceneBeat>("scene1");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 18000;

    const tick = (now: number) => {
      const elapsed = (now - start) % duration;
      const p = elapsed / duration;
      setProgress(p);

      if (elapsed < 5000) setBeat("scene1");
      else if (elapsed < 11500) setBeat("scene2");
      else setBeat("scene3");

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="w-full bg-[#1a1510] text-[#f7f1e7] border-b border-white/15">
      <SectionHeader
        number="02"
        title="HOUSEWARMING 3D INVITE"
        description=""
        dark
      />

      <div className="py-8 sm:py-10 px-4 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[92vw] sm:max-w-[420px] md:max-w-[460px] lg:max-w-[500px] xl:max-w-[540px] aspect-[9/16] max-h-[82vh] rounded-3xl overflow-hidden border border-[#C8A464]/35 shadow-[0_30px_80px_rgba(0,0,0,0.85)] bg-[#F3EAD3]">
          <Canvas camera={{ position: [0, 0, 7.4], fov: 50 }}>
            <HousewarmingScene3D progress={progress} />
          </Canvas>

          {/* Sequential Invitation Typography in Jharokha Arch */}
          <div className="absolute inset-x-10 top-[22%] bottom-[38%] flex flex-col items-center justify-center text-center text-[#4A3B2C] z-20 pointer-events-none drop-shadow-[0_1px_6px_rgba(243,234,211,0.9)]">
            {/* Scene 1: Invocation */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                beat === "scene1"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <div className="w-12 h-12 rounded-full border-2 border-[#C8A464] bg-[#F3EAD3]/80 flex items-center justify-center text-[#7A2E2E] font-serif text-xl font-bold mb-3 shadow-md">
                ॐ
              </div>
              <p className="font-serif text-base sm:text-lg font-bold tracking-wider text-[#7A2E2E]">
                {hwData.scene1.invocation}
              </p>
            </div>

            {/* Scene 2: Ceremony Title */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                beat === "scene2"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <p className="text-[10px] tracking-[0.18em] uppercase font-semibold text-[#4A3B2C]">
                {hwData.scene2.blessing}
              </p>
              <p className="mt-2 text-[9px] tracking-[0.16em] uppercase opacity-85 max-w-[230px]">
                {hwData.scene2.intro}
              </p>
              <h3 className="mt-3 font-serif italic text-2xl sm:text-3xl text-[#7A2E2E] leading-snug">
                {hwData.scene2.title}
              </h3>
            </div>

            {/* Scene 3: Date & Venue */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                beat === "scene3"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <p className="font-serif italic text-2xl text-[#7A2E2E]">
                {hwData.scene3.join}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm font-serif font-bold tracking-wider">
                {hwData.scene3.date}
              </p>
              <p className="mt-3 text-[9px] tracking-[0.2em] uppercase font-semibold text-[#7A2E2E]">
                {hwData.scene3.venueLabel}
              </p>
              <p className="mt-1 text-xs font-serif font-semibold max-w-[240px]">
                {hwData.scene3.venue}
              </p>
              <p className="mt-2 text-xs font-serif font-bold text-[#4A3B2C]">
                {hwData.scene3.time}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
