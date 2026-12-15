"use client";

import React, { useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import stdData from "../data/saveTheDate.json";

function SaveTheDateScene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/save-the-date.jpg");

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
      <ambientLight intensity={1.05} color="#fff9f0" />
      <pointLight position={[0, 2, 4]} intensity={1.8} color="#ffebc2" distance={12} />
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[13.6, 7.8]} />
        <meshStandardMaterial map={texture} roughness={0.68} metalness={0.05} />
      </mesh>
      <Sparkles
        count={60}
        scale={[10, 6, 2.5]}
        size={2.2}
        speed={0.35}
        color="#C59B48"
      />
    </>
  );
}

export default function SaveTheDate3D() {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 12000;

    const tick = (now: number) => {
      const elapsed = (now - start) % duration;
      const p = elapsed / duration;
      setProgress(p);
      setRevealed(elapsed > 1500);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="04"
        title="SAVE THE DATE 3D INVITE"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#FAF6EE]">
          <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }}>
            <SaveTheDateScene3D progress={progress} />
          </Canvas>

          {/* Gold Monogram & Couple Names in Ivory Arch Center */}
          <div
            className={`absolute inset-x-8 top-[16%] bottom-[22%] flex flex-col items-center justify-center text-center text-[#5A3E28] z-20 pointer-events-none transition-all duration-1000 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#9E4A47] font-bold">
              {stdData.eyebrow}
            </p>

            {/* Gold Monogram Crest */}
            <div className="my-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#C59B48] bg-[#FAF6EE]/95 flex items-center justify-center font-serif text-2xl sm:text-3xl font-bold text-[#C59B48] shadow-md">
              {stdData.monogram}
            </div>

            <h3 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[0.12em] text-[#C59B48]">
              {stdData.couple}
            </h3>

            <p className="mt-3 font-serif text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#5A3E28]">
              {stdData.date}
            </p>
            <p className="mt-1 font-mono text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#5A3E28]/80">
              {stdData.venue}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
