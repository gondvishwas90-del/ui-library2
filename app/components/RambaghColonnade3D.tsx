"use client";

import React, { useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import rambaghData from "../data/rambaghInvite.json";

function RambaghScene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/rambagh-colonnade.jpg");

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    const pan = Math.sin(progress * Math.PI * 2) * 0.35;
    const targetZ = 6.2 - Math.min(progress / 0.3, 1) * 0.9 + Math.sin(t * 0.5) * 0.05;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pan, 0.05);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      Math.cos(t * 0.4) * 0.03,
      0.06
    );
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={1.08} color="#fff9f0" />
      <pointLight position={[0, 2, 4]} intensity={1.9} color="#ffecc7" distance={12} />
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[13.6, 7.8]} />
        <meshStandardMaterial map={texture} roughness={0.65} metalness={0.05} />
      </mesh>
      <Sparkles
        count={60}
        scale={[10, 6, 2.5]}
        size={2.2}
        speed={0.35}
        color="#C89B3C"
      />
    </>
  );
}

export default function RambaghColonnade3D() {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 15350;

    const tick = (now: number) => {
      const elapsed = (now - start) % duration;
      setProgress(elapsed / duration);
      setRevealed(elapsed > 1400);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="06"
        title="RAMBAGH COLONNADE 3D INVITE"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#FFF9F0]">
          <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }}>
            <RambaghScene3D progress={progress} />
          </Canvas>

          {/* Center Arch Invitation Copy */}
          <div
            className={`absolute inset-x-8 top-[16%] bottom-[22%] flex flex-col items-center justify-center text-center text-[#3D2B1F] z-20 pointer-events-none transition-all duration-1000 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Crimson & Gold Monogram */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#C89B3C] bg-[#8B1E24] flex items-center justify-center font-serif text-xl sm:text-2xl font-bold text-[#F5E6D3] shadow-lg">
              {rambaghData.monogram}
            </div>

            <p className="mt-3 font-serif text-xs sm:text-sm text-[#3D2B1F]/85 max-w-xs">
              {rambaghData.intro}
            </p>

            <h3 className="mt-2 font-serif italic text-2xl sm:text-4xl lg:text-5xl text-[#8B1E24]">
              {rambaghData.bride}{" "}
              <span className="text-lg sm:text-2xl not-italic text-[#C89B3C]">
                with
              </span>{" "}
              {rambaghData.groom}
            </h3>

            {/* 3-Column Metadata Row */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[11px] sm:text-xs font-serif font-semibold text-[#3D2B1F] bg-[#FFF9F0]/80 px-4 py-2 rounded-full border border-[#C89B3C]/40">
              <span>{rambaghData.time}</span>
              <span className="text-[#C89B3C]">|</span>
              <span>{rambaghData.date}</span>
              <span className="text-[#C89B3C]">|</span>
              <span>{rambaghData.venue}</span>
            </div>

            <p className="mt-3 text-[11px] sm:text-xs font-serif italic text-[#3D2B1F]/80 max-w-sm">
              {rambaghData.footer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
