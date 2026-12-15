"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";

function ZariPavilionScene({ isOpen }: { isOpen: boolean }) {
  const texture = useLoader(THREE.TextureLoader, "/img/zari-pavilion.jpg");
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    const targetRot = isOpen ? 1.5 : 0;

    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.y,
        -targetRot,
        0.045
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.y,
        targetRot,
        0.045
      );
    }

    const targetZ = isOpen ? 5.6 : 6.4;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
    camera.position.x = Math.sin(t * 0.3) * 0.05;
    camera.position.y = Math.cos(t * 0.35) * 0.03;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={1.08} color="#fffaf2" />
      <pointLight position={[0, 2, 4]} intensity={1.7} color="#ffebc2" distance={12} />

      {/* Photorealistic 16:9 Rajasthani Pavilion & Couple */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[13.6, 7.8]} />
        <meshStandardMaterial map={texture} roughness={0.68} metalness={0.05} />
      </mesh>

      {/* Swinging Teak/Walnut Double Doors */}
      <group ref={leftDoorRef} position={[-2.1, 0, 0.25]}>
        <mesh position={[1.05, 0, 0]}>
          <boxGeometry args={[2.08, 6.2, 0.08]} />
          <meshStandardMaterial color="#5a3a22" roughness={0.55} metalness={0.12} />
        </mesh>
      </group>
      <group ref={rightDoorRef} position={[2.1, 0, 0.25]}>
        <mesh position={[-1.05, 0, 0]}>
          <boxGeometry args={[2.08, 6.2, 0.08]} />
          <meshStandardMaterial color="#5a3a22" roughness={0.55} metalness={0.12} />
        </mesh>
      </group>

      <Sparkles
        count={55}
        scale={[10, 6, 2.5]}
        size={2.1}
        speed={0.32}
        color="#d4af7a"
      />
    </>
  );
}

export default function LakesideMandap3D() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="06"
        title="CHHATRI PAVILION 3D INVITE"
        description=""
      />

      <div className="w-full">
        <div
          onClick={() => setIsOpen((p) => !p)}
          className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#faf7f2] cursor-pointer select-none"
        >
          <Canvas camera={{ position: [0, 0, 6.4], fov: 48 }}>
            <ZariPavilionScene isOpen={isOpen} />
          </Canvas>
        </div>
      </div>
    </section>
  );
}
