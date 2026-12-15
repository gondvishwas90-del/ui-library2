"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";

function PortalScene({ isOpen }: { isOpen: boolean }) {
  const courtyardTex = useLoader(THREE.TextureLoader, "/img/palace-courtyard.jpg");
  const archTex = useLoader(THREE.TextureLoader, "/img/save-the-date.jpg");

  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    const targetRot = isOpen ? 1.45 : 0;

    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.y,
        -targetRot,
        0.06
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.y,
        targetRot,
        0.06
      );
    }

    // Smooth camera glide through the 3D cutout tunnel
    const targetZ = isOpen ? 2.1 : 6.2;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.045);
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      Math.sin(t * 0.35) * 0.04,
      0.05
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      Math.cos(t * 0.4) * 0.03,
      0.05
    );
    camera.lookAt(0, 0, -4);
  });

  return (
    <>
      <ambientLight intensity={1.05} color="#fff9f0" />
      <pointLight position={[0, 1.5, 4]} intensity={2.2} color="#ffebc2" distance={14} />

      {/* Deep Courtyard Destination */}
      <mesh position={[0, 0, -5.2]}>
        <planeGeometry args={[14.5, 8.2]} />
        <meshStandardMaterial map={courtyardTex} roughness={0.65} />
      </mesh>

      {/* 3D Cutout Tunnel Archways (receding in Z) */}
      {[-3.4, -1.7].map((zPos, i) => (
        <mesh key={zPos} position={[0, 0, zPos]}>
          <planeGeometry args={[12.5 - i * 0.6, 7.2 - i * 0.3]} />
          <meshStandardMaterial
            map={archTex}
            transparent
            opacity={0.92}
            roughness={0.7}
          />
        </mesh>
      ))}

      {/* Left & Right Carved Cutout Double Doors */}
      <group ref={leftDoorRef} position={[-2.2, 0, 0.2]}>
        <mesh position={[1.1, 0, 0]}>
          <boxGeometry args={[2.18, 5.8, 0.08]} />
          <meshStandardMaterial color="#5c3d24" roughness={0.55} metalness={0.15} />
        </mesh>
        {/* Brass Ring Knocker */}
        <mesh position={[1.85, -0.2, 0.07]}>
          <torusGeometry args={[0.14, 0.025, 12, 24]} />
          <meshStandardMaterial color="#d4af7a" roughness={0.25} metalness={0.85} />
        </mesh>
      </group>

      <group ref={rightDoorRef} position={[2.2, 0, 0.2]}>
        <mesh position={[-1.1, 0, 0]}>
          <boxGeometry args={[2.18, 5.8, 0.08]} />
          <meshStandardMaterial color="#5c3d24" roughness={0.55} metalness={0.15} />
        </mesh>
        {/* Brass Ring Knocker */}
        <mesh position={[-1.85, -0.2, 0.07]}>
          <torusGeometry args={[0.14, 0.025, 12, 24]} />
          <meshStandardMaterial color="#d4af7a" roughness={0.25} metalness={0.85} />
        </mesh>
      </group>

      <Sparkles
        count={65}
        scale={[10, 6, 6]}
        size={2.2}
        speed={0.35}
        color="#d4af7a"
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
        title="3D PORTAL DOOR & TUNNEL"
        description=""
      />

      <div className="w-full">
        <div
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative w-full h-[75vh] sm:h-[85vh] overflow-hidden bg-[#FAF6EE] cursor-pointer select-none"
        >
          <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }}>
            <PortalScene isOpen={isOpen} />
          </Canvas>

          {/* Ganesh Logo, Bride & Groom Image & Data (visible when door opens) */}
          <div
            className={`pointer-events-none absolute inset-x-8 top-[10%] bottom-[20%] flex flex-col items-center justify-center text-center text-[#3d291a] z-20 transition-all duration-1000 ${
              isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#d4af7a] bg-[#FAF6EE]/95 flex items-center justify-center text-[#9E4A47] font-serif text-xl sm:text-2xl font-bold shadow-md">
              ॐ
            </div>
            <p className="mt-2 font-serif text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#9E4A47]">
              || Shree Ganeshay Namah ||
            </p>

            {/* Bride & Groom Framed Portrait */}
            <div className="my-3 w-28 h-36 sm:w-36 sm:h-44 rounded-t-full rounded-b-xl overflow-hidden border-2 border-[#d4af7a] shadow-xl bg-[#1a1412]">
              <img
                src="/img/mughal-scene.jpg"
                alt="Bride and Groom"
                className="w-full h-full object-cover object-bottom scale-125"
              />
            </div>

            <h3 className="font-serif italic text-3xl sm:text-5xl text-[#3d291a] drop-shadow-[0_1px_6px_rgba(255,244,230,0.9)]">
              Shanaya &amp; Faran
            </h3>
            <p className="mt-1.5 font-serif text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#4a3425]">
              Bride &amp; Groom · 27 January 2027
            </p>
            <p className="mt-1 font-mono text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#4a3425]/80">
              Al Zahiya Wedding Hall · Dubai
            </p>
          </div>

          {/* Subtle Click Cue */}
          <div className="pointer-events-none absolute bottom-6 inset-x-0 flex justify-center z-20">
            <span className="px-5 py-2 rounded-full bg-white/85 backdrop-blur-sm border border-[#d4af7a]/50 text-[#4a3425] text-xs font-bold uppercase tracking-[0.2em] shadow-md">
              {isOpen ? "Click to Close Door" : "Click Door to Enter Tunnel →"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
