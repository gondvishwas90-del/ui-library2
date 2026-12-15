"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import sagaData from "../data/royalSaga.json";

function RoyalSagaScene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/royal-saga.jpg");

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
      <ambientLight intensity={1.08} color="#fffaf2" />
      <pointLight position={[0, 2, 4]} intensity={1.7} color="#ffebc2" distance={12} />
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[13.6, 7.8]} />
        <meshStandardMaterial map={texture} roughness={0.68} metalness={0.05} />
      </mesh>
      <Sparkles
        count={60}
        scale={[10, 6, 2.5]}
        size={2.2}
        speed={0.35}
        color="#C99A49"
      />
    </>
  );
}

export default function RoyalSaga3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [curtainOpen, setCurtainOpen] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      // Opens smoothly from 0 -> 1 as the section enters the viewport
      const raw = (vh - rect.top) / (vh * 0.65);
      setCurtainOpen(Math.max(0, Math.min(1, raw)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 12000;

    const tick = (now: number) => {
      const elapsed = (now - start) % duration;
      const p = elapsed / duration;
      setProgress(p);
      setRevealed(elapsed > 1000);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="07"
        title="ROYAL SAGA 3D INVITE"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#FAF7F2]">
          <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }}>
            <RoyalSagaScene3D progress={progress} />
          </Canvas>

          {/* Gold Double-Ring Monogram & Couple Typography */}
          <div
            className={`pointer-events-none absolute inset-x-8 top-[12%] bottom-[26%] flex flex-col items-center justify-center text-center text-[#3d291a] z-20 transition-all duration-1000 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Double-Ring Gold Monogram */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#C99A49] p-1 bg-[#FAF7F2]/95 shadow-md flex items-center justify-center">
              <div className="w-full h-full rounded-full border border-[#C99A49]/70 flex items-center justify-center font-serif text-xl sm:text-2xl font-bold text-[#C99A49]">
                {sagaData.monogram}
              </div>
            </div>

            <p className="mt-3 font-serif italic text-sm sm:text-base text-[#7A141E]">
              {sagaData.hashtag}
            </p>
            <h3 className="mt-2 font-serif italic text-4xl sm:text-6xl text-[#2d2118] drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)]">
              {sagaData.couple}
            </h3>
            <p className="mt-2 font-serif text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#C99A49]">
              {sagaData.subtitle}
            </p>
            <p className="mt-1 font-mono text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#4a3425]/80">
              {sagaData.details}
            </p>
          </div>
          {/* Scroll-Driven Royal Curtains */}
          <div
            style={{
              transform: `translateX(-${curtainOpen * 100}%)`,
              background:
                "repeating-linear-gradient(90deg, #5c1018 0px, #7A141E 22px, #470a10 44px)",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-30 border-r-4 border-[#C99A49] shadow-[12px_0_30px_rgba(0,0,0,0.45)] transition-transform duration-150 ease-out"
          />
          <div
            style={{
              transform: `translateX(${curtainOpen * 100}%)`,
              background:
                "repeating-linear-gradient(90deg, #5c1018 0px, #7A141E 22px, #470a10 44px)",
            }}
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-30 border-l-4 border-[#C99A49] shadow-[-12px_0_30px_rgba(0,0,0,0.45)] transition-transform duration-150 ease-out"
          />
        </div>
      </div>
    </section>
  );
}
