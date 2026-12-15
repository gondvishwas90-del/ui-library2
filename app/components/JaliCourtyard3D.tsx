"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";

function FallingPetals3D() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 90;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 2] = 0.4 + Math.random() * 1.2;
    }
    return arr;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const pos = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) - delta * 0.55;
      let x = pos.getX(i) + Math.sin(t + i) * 0.004;
      if (y < -3.6) y = 3.6;
      pos.setY(i, y);
      pos.setX(i, x);
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e87a90" size={0.09} transparent opacity={0.85} />
    </points>
  );
}

function BrassBell3D({
  position,
  phase = 0,
}: {
  position: [number, number, number];
  phase?: number;
}) {
  const bellRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (bellRef.current) {
      bellRef.current.rotation.z = Math.sin(t * 1.4 + phase) * 0.08;
    }
  });

  const brassMat = (
    <meshStandardMaterial
      color="#d9b25f"
      emissive="#7a5818"
      emissiveIntensity={0.25}
      roughness={0.25}
      metalness={0.7}
    />
  );

  return (
    <group ref={bellRef} position={position}>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 1.4, 8]} />
        {brassMat}
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <coneGeometry args={[0.14, 0.28, 24]} />
        {brassMat}
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        {brassMat}
      </mesh>
    </group>
  );
}

function JaliScene3D({ progress }: { progress: number }) {
  const texture = useLoader(THREE.TextureLoader, "/img/jali-courtyard.jpg");

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    const push = Math.min(progress / 0.3, 1);
    const targetZ = 6.2 - push * 0.9 + Math.sin(t * 0.5) * 0.05;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.x = Math.sin(t * 0.35) * 0.04;
    camera.position.y = Math.cos(t * 0.4) * 0.03;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={1.08} color="#fff9f2" />
      <pointLight position={[0, 2, 4]} intensity={1.7} color="#ffebc2" distance={12} />

      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[4.8, 7.8]} />
        <meshStandardMaterial map={texture} roughness={0.68} metalness={0.05} />
      </mesh>

      <BrassBell3D position={[-1.7, 2.3, 0.6]} phase={0} />
      <BrassBell3D position={[1.7, 2.3, 0.6]} phase={1.4} />
      <FallingPetals3D />

      {/* Flying Birds in Visible Upper Sky */}
      <group position={[-1.1, 1.65, 0.8]}>
        {[
          [0, 0, 0],
          [0.35, 0.16, 0.1],
          [-0.3, 0.1, -0.1],
        ].map(([bx, by, bz], i) => (
          <mesh key={`bird-${i}`} position={[bx, by, bz]} rotation={[0.2, 0.4, 0.25]}>
            <torusGeometry args={[0.11, 0.015, 6, 12, Math.PI]} />
            <meshStandardMaterial color="#4a3425" roughness={0.6} />
          </mesh>
        ))}
      </group>

      {/* 3D Roses Along the Visible Bottom */}
      {[
        [-1.6, -1.95, 0.7, "#e87a90"],
        [-0.8, -2.0, 0.75, "#d94f6d"],
        [0.8, -2.0, 0.75, "#e87a90"],
        [1.6, -1.95, 0.7, "#f4a2b8"],
      ].map(([rx, ry, rz, col], idx) => (
        <group key={`bot-rose-${idx}`} position={[rx as number, ry as number, rz as number]} scale={1.5}>
          {[0, 1, 2, 3, 4].map((p) => {
            const a = (p * Math.PI * 2) / 5;
            return (
              <mesh
                key={p}
                position={[Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05]}
                rotation={[0.45, -a, 0]}
              >
                <cylinderGeometry args={[0.05, 0.02, 0.015, 8]} />
                <meshStandardMaterial color={col as string} roughness={0.6} />
              </mesh>
            );
          })}
        </group>
      ))}

      <Sparkles
        count={55}
        scale={[8, 6, 2.5]}
        size={2.1}
        speed={0.32}
        color="#d9b25f"
      />
    </>
  );
}

export default function JaliCourtyard3D() {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 12000;

    const tick = (now: number) => {
      const elapsed = (now - start) % duration;
      setProgress(elapsed / duration);
      setRevealed(elapsed > 1000);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="10"
        title="JALI COURTYARD 3D INVITE"
        description=""
      />

      <div className="w-full">
        <div className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-gradient-to-b from-[#FDF2EA] via-[#FCE8DF] to-[#f3e6dc]">
          <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }}>
            <JaliScene3D progress={progress} />
          </Canvas>

          {/* Typography inside the Gold Filigree Plaque */}
          <div
            className={`pointer-events-none absolute inset-x-8 top-[22%] bottom-[54%] flex flex-col items-center justify-center text-center text-[#5c3a22] z-20 transition-all duration-1000 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <h3 className="font-serif italic text-2xl sm:text-4xl text-[#8B1A24] drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">
              Rohan &amp; Ananya
            </h3>
            <p className="mt-1 font-mono text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#5c3a22]">
              Sangeet Night · 16 December 2026
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
