"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";

function DoorAndTunnel({ isOpen }: { isOpen: boolean }) {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const openProgress = useRef(0);

  useFrame(({ camera }, delta) => {
    const target = isOpen ? 1 : 0;
    openProgress.current = THREE.MathUtils.lerp(
      openProgress.current,
      target,
      Math.min(delta * 2.4, 0.12)
    );

    const p = openProgress.current;

    // Swing double doors open smoothly in 3D
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = -p * 1.45;
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = p * 1.45;
    }

    // Glide camera forward through the 3D tunnel into the home
    camera.position.z = THREE.MathUtils.lerp(5.8, -5.2, p);
    camera.position.y = THREE.MathUtils.lerp(0.1, 0.25, p);
    camera.lookAt(0, 0.1, -12);
  });

  const goldMat = (
    <meshStandardMaterial color="#C59B48" roughness={0.28} metalness={0.82} />
  );
  const woodMat = (
    <meshStandardMaterial color="#5C3A21" roughness={0.55} metalness={0.1} />
  );
  const stoneMat = (
    <meshStandardMaterial color="#EFE6D5" roughness={0.65} metalness={0.05} />
  );

  return (
    <>
      <ambientLight intensity={0.85} color="#fff6e6" />
      <pointLight position={[0, 2, 4]} intensity={2.2} color="#ffd580" distance={14} />
      <pointLight position={[0, 1.5, -9]} intensity={4.5} color="#ffe4b5" distance={18} />

      {/* Outer Doorway Frame */}
      <group position={[0, 0, 0]}>
        <mesh position={[-1.9, 0, 0]}>
          <boxGeometry args={[0.5, 4.4, 0.5]} />
          {stoneMat}
        </mesh>
        <mesh position={[1.9, 0, 0]}>
          <boxGeometry args={[0.5, 4.4, 0.5]} />
          {stoneMat}
        </mesh>
        <mesh position={[0, 2.25, 0]}>
          <boxGeometry args={[4.3, 0.5, 0.5]} />
          {stoneMat}
        </mesh>

        {/* Left Hinged Door */}
        <group ref={leftDoorRef} position={[-1.62, 0, 0]}>
          <mesh position={[0.81, 0, 0]}>
            <boxGeometry args={[1.6, 3.9, 0.14]} />
            {woodMat}
          </mesh>
          <mesh position={[1.3, 0, 0.1]}>
            <torusGeometry args={[0.14, 0.03, 12, 24]} />
            {goldMat}
          </mesh>
        </group>

        {/* Right Hinged Door */}
        <group ref={rightDoorRef} position={[1.62, 0, 0]}>
          <mesh position={[-0.81, 0, 0]}>
            <boxGeometry args={[1.6, 3.9, 0.14]} />
            {woodMat}
          </mesh>
          <mesh position={[-1.3, 0, 0.1]}>
            <torusGeometry args={[0.14, 0.03, 12, 24]} />
            {goldMat}
          </mesh>
        </group>
      </group>

      {/* 3D Tunnel Arches leading into the Home */}
      {[-1.8, -3.6, -5.4, -7.2, -9.0].map((z, i) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-2.1, 0, 0]}>
            <boxGeometry args={[0.35, 4.4, 0.35]} />
            {stoneMat}
          </mesh>
          <mesh position={[2.1, 0, 0]}>
            <boxGeometry args={[0.35, 4.4, 0.35]} />
            {stoneMat}
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <torusGeometry args={[2.1, 0.12, 12, 32, Math.PI]} />
            {i % 2 === 0 ? goldMat : stoneMat}
          </mesh>
        </group>
      ))}

      {/* Warm Glowing Home Destination at End of Tunnel */}
      <mesh position={[0, 0, -11.5]}>
        <planeGeometry args={[10, 8]} />
        <meshBasicMaterial color="#FFF3DC" />
      </mesh>

      <Sparkles
        count={75}
        scale={[4, 4, 14]}
        position={[0, 0, -4]}
        size={2.5}
        speed={0.4}
        color="#FFD580"
      />
    </>
  );
}

export default function PortalDoor3D() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="05"
        title="3D PORTAL DOOR TUNNEL"
        description=""
      />

      <div className="w-full">
        <div
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#faf7f2] cursor-pointer select-none"
        >
          <Canvas camera={{ position: [0, 0.1, 5.8], fov: 50 }}>
            <DoorAndTunnel isOpen={isOpen} />
          </Canvas>

          {/* Subtle Interactive Prompt */}
          <div className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center justify-center text-center z-20">
            <span className="px-5 py-2 rounded-full bg-white/85 backdrop-blur border border-[#C59B48]/40 text-xs font-bold uppercase tracking-[0.22em] text-[#5C3A21] shadow-md">
              {isOpen ? "Welcome Home · Click to Close" : "Click Door to Enter 3D Tunnel"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
