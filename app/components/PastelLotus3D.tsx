"use client";

import React, { useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import lotusData from "../data/pastelLotus.json";

function PastelLotusScene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/pastel-lotus.jpg");

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    const push = Math.min(progress / 0.3, 1);
    const targetZ = 6.2 - push * 1.1 + Math.sin(t * 0.5) * 0.06;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      Math.sin(t * 0.35) * 0.05,
      0.06
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      Math.cos(t * 0.4) * 0.04,
      0.06
    );
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={1.08} color="#fff9f5" />
      <pointLight position={[0, 2, 4]} intensity={1.7} color="#ffe8ef" distance={12} />
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[13.6, 7.8]} />
        <meshStandardMaterial map={texture} roughness={0.68} metalness={0.05} />
      </mesh>
      <Sparkles
        count={60}
        scale={[10, 6, 2.5]}
        size={2.2}
        speed={0.35}
        color="#f5b8c6"
      />
    </>
  );
}

export default function PastelLotus3D() {
  const [progress, setProgress] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);

  useEffect(() => {
    if (!letterOpen) return;
    let raf = 0;
    const start = performance.now();
    const duration = 12000;

    const tick = (now: number) => {
      const elapsed = (now - start) % duration;
      setProgress(elapsed / duration);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [letterOpen]);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="08"
        title="PASTEL LOTUS PALACE 3D"
        description=""
      />

      <div className="w-full">
        <div
          onClick={() => setLetterOpen(true)}
          className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#FFF8F3] cursor-pointer select-none"
        >
          <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }}>
            <PastelLotusScene3D progress={progress} />
          </Canvas>

          {/* Two Elephants Walking Inward, Stopping & Raising Trunks */}
          <div
            style={{
              left: letterOpen ? "30%" : "2%",
              transition: "left 2.2s ease-out, opacity 0.8s ease",
            }}
            className={`pointer-events-none absolute bottom-4 z-20 ${
              letterOpen ? "opacity-95" : "opacity-0"
            }`}
          >
            <span
              className={`text-4xl sm:text-6xl drop-shadow-md inline-block -scale-x-100 transition-transform duration-700 delay-[2200ms] ${
                letterOpen ? "-rotate-12 scale-110" : "rotate-0"
              }`}
            >
              🐘
            </span>
          </div>
          <div
            style={{
              right: letterOpen ? "30%" : "2%",
              transition: "right 2.2s ease-out, opacity 0.8s ease",
            }}
            className={`pointer-events-none absolute bottom-4 z-20 ${
              letterOpen ? "opacity-95" : "opacity-0"
            }`}
          >
            <span
              className={`text-4xl sm:text-6xl drop-shadow-md inline-block transition-transform duration-700 delay-[2200ms] ${
                letterOpen ? "rotate-12 scale-110" : "rotate-0"
              }`}
            >
              🐘
            </span>
          </div>

          {/* Typography in Upper-Center Pastel Sky */}
          <div
            className={`pointer-events-none absolute inset-x-8 top-[10%] bottom-[42%] flex flex-col items-center justify-center text-center text-[#3d291a] z-20 transition-all duration-1000 ${
              letterOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="font-serif italic text-sm sm:text-base text-[#8B1A24]">
              {lotusData.hashtag}
            </p>
            <h3 className="mt-2 font-serif italic text-4xl sm:text-6xl text-[#2d2118] drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)]">
              {lotusData.couple}
            </h3>
            <p className="mt-2 font-serif text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#9E4A47]">
              {lotusData.date}
            </p>
            <p className="mt-1 font-mono text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#4a3425]/80">
              {lotusData.venue}
            </p>
          </div>

          {/* Opening Wax-Sealed Wedding Letter */}
          <div
            className={`absolute inset-0 z-30 flex items-center justify-center bg-[#FDF3EB]/95 transition-all duration-1000 ${
              letterOpen
                ? "opacity-0 scale-110 pointer-events-none"
                : "opacity-100 scale-100"
            }`}
          >
            <div className="w-[300px] sm:w-[380px] p-8 rounded-2xl bg-[#FAF6EE] border-2 border-[#C59B48]/60 shadow-2xl text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#8B1A24] text-[#FAF6EE] flex items-center justify-center font-serif text-lg font-bold shadow-md">
                A&amp;A
              </div>
              <p className="mt-4 font-serif italic text-2xl text-[#3d291a]">
                You Are Invited
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#9E4A47]">
                Click to Open Letter →
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
