"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import mehendiData from "../data/mehendiBazaar.json";

function Rose3D({
  position,
  color = "#e88ca5",
  scale = 1,
}: {
  position: [number, number, number];
  color?: string;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Inner Bud */}
      <mesh position={[0, 0.02, 0]}>
        <coneGeometry args={[0.035, 0.06, 8]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
      {/* 5 Layered Overlapping Petals */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * Math.PI * 2) / 5;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.045, 0, Math.sin(angle) * 0.045]}
            rotation={[0.45, -angle, 0]}
          >
            <cylinderGeometry args={[0.045, 0.02, 0.015, 8]} />
            <meshStandardMaterial color={color} roughness={0.6} />
          </mesh>
        );
      })}
      {/* Green Leaf Blades */}
      {[0.6, 2.7, 4.8].map((a, idx) => (
        <mesh
          key={`leaf-${idx}`}
          position={[Math.cos(a) * 0.075, -0.02, Math.sin(a) * 0.075]}
          rotation={[0.2, -a, 0.3]}
        >
          <boxGeometry args={[0.07, 0.008, 0.035]} />
          <meshStandardMaterial color="#4b7a57" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function Birdcage3D({ position, phase = 0 }: { position: [number, number, number]; phase?: number }) {
  const cageRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (cageRef.current) {
      cageRef.current.rotation.z = Math.sin(t * 1.1 + phase) * 0.05;
      cageRef.current.rotation.y = t * 0.18;
    }
  });

  const brassMat = (
    <meshStandardMaterial color="#c8a258" roughness={0.26} metalness={0.85} />
  );

  return (
    <group ref={cageRef} position={position}>
      {/* Hanging Chain */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 1.4, 8]} />
        {brassMat}
      </mesh>
      {/* Top Ring */}
      <mesh position={[0, 0.65, 0]}>
        <torusGeometry args={[0.08, 0.015, 8, 20]} />
        {brassMat}
      </mesh>
      {/* Domed Top Arch Rings */}
      {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((rot, idx) => (
        <mesh key={`arch-${idx}`} position={[0, 0.42, 0]} rotation={[0, rot, 0]}>
          <torusGeometry args={[0.37, 0.011, 8, 24, Math.PI]} />
          {brassMat}
        </mesh>
      ))}
      {/* Mid-belt Ring */}
      <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.37, 0.012, 8, 28]} />
        {brassMat}
      </mesh>
      {/* Vertical Cage Bars */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i * Math.PI * 2) / 8;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.36, 0.05, Math.sin(angle) * 0.36]}
          >
            <cylinderGeometry args={[0.01, 0.01, 0.76, 6]} />
            {brassMat}
          </mesh>
        );
      })}
      {/* Base Rim (Warm Bright Gold) */}
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.4, 0.36, 0.08, 24]} />
        <meshStandardMaterial
          color="#e6c373"
          emissive="#8a6420"
          emissiveIntensity={0.35}
          roughness={0.3}
          metalness={0.45}
        />
      </mesh>
      {/* 3 Glowing Pillar Candles Inside Cage */}
      {[
        [0, -0.1, 0, 0.07, 0.42],
        [-0.14, -0.17, 0.06, 0.055, 0.28],
        [0.14, -0.2, 0.06, 0.05, 0.22],
      ].map(([cx, cy, cz, r, h], idx) => (
        <group key={`candle-${idx}`} position={[cx, cy, cz]}>
          <mesh>
            <cylinderGeometry args={[r, r, h, 16]} />
            <meshStandardMaterial color="#fff3dc" roughness={0.5} />
          </mesh>
          <mesh position={[0, (h as number) / 2 + 0.035, 0]}>
            <coneGeometry args={[0.018, 0.06, 8]} />
            <meshStandardMaterial
              color="#ffcf70"
              emissive="#ff9d2e"
              emissiveIntensity={2.8}
            />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 0.05, 0]} color="#ffd580" intensity={1.4} distance={3.5} />
      {/* Top Rose Cluster */}
      <Rose3D position={[0, 0.78, 0]} color="#e88ca5" scale={1.15} />
      <Rose3D position={[-0.09, 0.75, 0.04]} color="#f7d6e0" scale={0.9} />
      {/* 3D Flowers & Foliage Around Base */}
      <Rose3D position={[0, -0.24, 0.2]} color="#e88ca5" scale={1.25} />
      <Rose3D position={[-0.2, -0.24, 0.14]} color="#f7d6e0" scale={1.05} />
      <Rose3D position={[0.2, -0.24, 0.14]} color="#d95d7a" scale={1.05} />
      <Rose3D position={[0.1, -0.22, -0.16]} color="#f4a2b8" scale={0.95} />
    </group>
  );
}

function MehendiScene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/mehendi-bazaar.jpg");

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
      <Birdcage3D position={[-3.3, 1.15, 0.85]} phase={0} />
      <Birdcage3D position={[3.3, 1.15, 0.85]} phase={1.5} />
      <Sparkles
        count={60}
        scale={[10, 6, 2.5]}
        size={2.2}
        speed={0.35}
        color="#d4af7a"
      />
    </>
  );
}

export default function MehendiBazaar3D() {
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
      setRevealed(elapsed > 1000);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="09"
        title="MEHENDI BAZAAR 3D INVITE"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#FBF6EE]">
          <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }}>
            <MehendiScene3D progress={progress} />
          </Canvas>

          {/* Typography in Upper-Center Ivory Sky */}
          <div
            className={`pointer-events-none absolute inset-x-8 top-[10%] bottom-[42%] flex flex-col items-center justify-center text-center text-[#3d291a] z-20 transition-all duration-1000 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="font-serif italic text-base sm:text-xl text-[#9E4A47]">
              {mehendiData.event}
            </p>
            <h3 className="mt-2 font-serif italic text-4xl sm:text-6xl text-[#2d2118] drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)]">
              {mehendiData.couple}
            </h3>
            <p className="mt-2 font-serif text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#C59B48]">
              {mehendiData.date}
            </p>
            <p className="mt-1 font-mono text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#4a3425]/80">
              {mehendiData.wardrobe}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
