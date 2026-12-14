"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";

function MughalArchway() {
  const groupRef = useRef<THREE.Group>(null);

  // Carved Mughal Scalloped (Cusped) Archway Geometry
  const archGeometry = useMemo(() => {
    const outer = new THREE.Shape();
    outer.moveTo(-2.4, -3.2);
    outer.lineTo(-2.4, 3.3);
    outer.lineTo(2.4, 3.3);
    outer.lineTo(2.4, -3.2);
    outer.lineTo(1.75, -3.2);
    outer.lineTo(1.75, 0.8);

    // Scalloped inner curve (right to left)
    outer.quadraticCurveTo(1.65, 1.45, 1.2, 1.65);
    outer.quadraticCurveTo(0.9, 2.15, 0.45, 2.25);
    outer.quadraticCurveTo(0.2, 2.65, 0, 2.75);
    outer.quadraticCurveTo(-0.2, 2.65, -0.45, 2.25);
    outer.quadraticCurveTo(-0.9, 2.15, -1.2, 1.65);
    outer.quadraticCurveTo(-1.65, 1.45, -1.75, 0.8);

    outer.lineTo(-1.75, -3.2);
    outer.closePath();

    return new THREE.ExtrudeGeometry(outer, {
      depth: 0.45,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.35) * 0.04;
    }
  });

  const marbleMat = (
    <meshStandardMaterial color="#f3eadc" roughness={0.28} metalness={0.08} />
  );
  const goldMat = (
    <meshStandardMaterial color="#d4af7a" roughness={0.25} metalness={0.85} />
  );

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main Carved Mughal Arch */}
      <mesh geometry={archGeometry} position={[0, 0, -0.22]} castShadow receiveShadow>
        {marbleMat}
      </mesh>

      {/* Left & Right Fluted Marble Pillars */}
      {[-1.95, 1.95].map((x) => (
        <group key={x} position={[x, -0.4, 0.12]}>
          <mesh position={[0, -2.55, 0]}>
            <boxGeometry args={[0.62, 0.35, 0.62]} />
            {goldMat}
          </mesh>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.24, 4.8, 16]} />
            {marbleMat}
          </mesh>
          <mesh position={[0, 2.45, 0]}>
            <cylinderGeometry args={[0.3, 0.2, 0.32, 16]} />
            {goldMat}
          </mesh>
        </group>
      ))}

      {/* 2-Tier Crystal Chandelier at Top Center */}
      <group position={[0, 2.15, 0.15]}>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
          {goldMat}
        </mesh>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[0.34, 0.025, 12, 32]} />
          {goldMat}
        </mesh>
        <mesh position={[0, -0.24, 0]}>
          <torusGeometry args={[0.2, 0.02, 12, 24]} />
          {goldMat}
        </mesh>
        <pointLight color="#ffd580" intensity={3.5} distance={7} />
        <mesh position={[0, -0.1, 0]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color="#fff6e0"
            emissive="#ffd580"
            emissiveIntensity={1.6}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Hanging Warm-Lit Brass Lanterns */}
      {[
        [-1.15, 1.35],
        [1.15, 1.35],
        [-1.5, 0.65],
        [1.5, 0.65],
      ].map(([lx, ly], i) => (
        <group key={i} position={[lx, ly, 0.1]}>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.45, 6]} />
            {goldMat}
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.08, 0.06, 0.22, 8]} />
            <meshStandardMaterial
              color="#ffb347"
              emissive="#ff9933"
              emissiveIntensity={2.2}
            />
          </mesh>
          <pointLight color="#ffb347" intensity={1.2} distance={3} />
        </group>
      ))}

      {/* Cascading Blush & Cream Floral Garlands */}
      {[
        [-1.65, 2.35],
        [-1.4, 2.15],
        [-1.75, 1.9],
        [1.65, 2.35],
        [1.4, 2.15],
        [1.75, 1.9],
      ].map(([fx, fy], i) => (
        <mesh key={i} position={[fx, fy, 0.25]}>
          <sphereGeometry args={[0.22, 14, 14]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#e8b4bc" : "#f7e6e8"}
            roughness={0.7}
          />
        </mesh>
      ))}

      {/* Marble Terrace Steps */}
      <mesh position={[0, -3.15, 0.2]} receiveShadow>
        <boxGeometry args={[5.2, 0.3, 1.4]} />
        {marbleMat}
      </mesh>
      <mesh position={[0, -3.45, 0.45]} receiveShadow>
        <boxGeometry args={[5.6, 0.3, 1.8]} />
        <meshStandardMaterial color="#dfd3c3" roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function MughalWedding3D() {
  return (
    <section className="w-full bg-[#120e0c] text-[#f7f1e7] border-b border-white/15">
      <SectionHeader
        number="03"
        title="STEP 1 — 3D MUGHAL OPENING GATEWAY"
        description="Real WebGL Three.js 3D gateway: carved cusped arch, fluted pillars, chandelier, lanterns & florals (drag to orbit)"
        dark
      />

      <div className="py-10 px-4 flex flex-col items-center justify-center">
        <div className="w-full max-w-[440px] aspect-[9/16] rounded-3xl overflow-hidden border border-[#d4af7a]/35 shadow-[0_30px_80px_rgba(0,0,0,0.85)] bg-gradient-to-b from-[#2b1f24] via-[#1a1412] to-[#0d0a09]">
          <Canvas camera={{ position: [0, 0.1, 7.2], fov: 45 }} shadows>
            <ambientLight intensity={0.45} color="#ffe8cc" />
            <directionalLight
              position={[3, 5, 6]}
              intensity={1.6}
              color="#ffd2a6"
              castShadow
            />
            <directionalLight position={[-4, 2, -4]} intensity={0.8} color="#e8a89a" />

            <MughalArchway />

            <Sparkles
              count={55}
              scale={[5, 6, 3]}
              size={2.2}
              speed={0.35}
              color="#ffd580"
            />
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              minDistance={4.5}
              maxDistance={10}
              maxPolarAngle={Math.PI / 1.8}
              minPolarAngle={Math.PI / 2.6}
            />
          </Canvas>
        </div>
        <p className="mt-4 text-xs text-[#d4af7a]/80 tracking-wider uppercase">
          Drag to rotate 3D Gateway · Scroll to zoom
        </p>
      </div>
    </section>
  );
}
