"use client";

import React, { useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import palaceData from "../data/palaceInvite.json";

type PalaceBeat = "scene1" | "scene2" | "scene3";

function PalaceScene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/palace-courtyard.jpg");

  useFrame(({ camera, pointer, clock }) => {
    const t = clock.getElapsedTime();
    const push = Math.min(progress / 0.25, 1);
    const targetZ = 6.2 - push * 1.1 + Math.sin(t * 0.5) * 0.06;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      pointer.x * 0.35 + Math.sin(t * 0.35) * 0.05,
      0.06
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      pointer.y * 0.22 + Math.cos(t * 0.4) * 0.04,
      0.06
    );
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={1.05} color="#ffffff" />
      <pointLight position={[0, 2, 4]} intensity={1.8} color="#fff5e0" distance={12} />
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[12.8, 7.2]} />
        <meshStandardMaterial map={texture} roughness={0.65} metalness={0.05} />
      </mesh>
      <Sparkles
        count={60}
        scale={[10, 6, 2.5]}
        size={2.2}
        speed={0.35}
        color="#C5A059"
      />
    </>
  );
}

export default function PalaceCourtyard3D() {
  const [beat, setBeat] = useState<PalaceBeat>("scene1");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 18000;

    const tick = (now: number) => {
      const elapsed = (now - start) % duration;
      const p = elapsed / duration;
      setProgress(p);

      if (elapsed < 6000) setBeat("scene1");
      else if (elapsed < 12000) setBeat("scene2");
      else setBeat("scene3");

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="03"
        title="PALACE COURTYARD 3D INVITE"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#F7F5EE]">
          <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }}>
            <PalaceScene3D progress={progress} />
          </Canvas>

          {/* Sequential Invitation Typography in Upper-Center Sky */}
          <div className="absolute inset-x-8 top-[12%] bottom-[44%] flex flex-col items-center justify-center text-center text-[#2A332D] z-20 pointer-events-none drop-shadow-[0_1px_8px_rgba(247,245,238,0.95)]">
            {/* Scene 1: Couple & Monogram */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                beat === "scene1"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <p className="font-serif text-xs sm:text-sm tracking-[0.2em] text-[#2A332D]/85">
                {palaceData.scene1.invocation}
              </p>
              <div className="my-3 w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#C5A059] bg-[#F7F5EE]/90 flex items-center justify-center font-serif text-xl sm:text-2xl font-bold text-[#C5A059] shadow-md">
                {palaceData.scene1.monogram}
              </div>
              <h3 className="font-serif italic text-3xl sm:text-5xl text-[#2A332D]">
                {palaceData.scene1.couple}
              </h3>
              <p className="mt-2 font-mono text-xs sm:text-sm font-bold tracking-[0.25em] text-[#C5A059]">
                {palaceData.scene1.hashtag}
              </p>
            </div>

            {/* Scene 2: Mayra */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                beat === "scene2"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <h3 className="font-serif italic text-4xl sm:text-5xl text-[#7A2E2E]">
                {palaceData.scene2.event}
              </h3>
              <p className="mt-3 font-serif text-sm sm:text-base font-bold tracking-wider">
                {palaceData.scene2.date}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#2A332D]/85">
                {palaceData.scene2.time}
              </p>
              <p className="mt-2 text-xs sm:text-sm font-serif">
                {palaceData.scene2.venue}
              </p>
            </div>

            {/* Scene 3: Pool */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ${
                beat === "scene3"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              <h3 className="font-serif italic text-4xl sm:text-5xl text-[#3A9BA5]">
                {palaceData.scene3.event}
              </h3>
              <p className="mt-2 text-xs sm:text-sm font-semibold tracking-wide text-[#2A332D]/85">
                {palaceData.scene3.tagline}
              </p>
              <p className="mt-3 font-serif text-sm sm:text-base font-bold tracking-wider">
                {palaceData.scene3.date}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium">
                {palaceData.scene3.time} · {palaceData.scene3.venue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
