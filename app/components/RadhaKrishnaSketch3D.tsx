"use client";

import React, { useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import SectionHeader from "./SectionHeader";
import sketchData from "../data/radhaKrishnaSketch.json";

const SCENE_IMAGES = [
  "/img/rk-1-temple.jpg",
  "/img/rk-2-ganesha.jpg",
  "/img/rk-3-hands.jpg",
  "/img/rk-4-couple.jpg",
  "/img/rk-5-haldi.jpg",
  "/img/rk-6-mehendi.jpg",
  "/img/rk-7-sangeet.jpg",
  "/img/rk-8-wedding.jpg",
  "/img/rk-9-reception.jpg",
];

function FrameScene3D({ imageUrl }: { imageUrl: string }) {
  const texture = useLoader(THREE.TextureLoader, imageUrl);

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    camera.position.z = 5.6 + Math.sin(t * 0.5) * 0.15;
    camera.position.x = Math.sin(t * 0.35) * 0.06;
    camera.position.y = Math.cos(t * 0.4) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={1.1} color="#fffaf2" />
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[4.4, 7.8]} />
        <meshStandardMaterial map={texture} roughness={0.68} />
      </mesh>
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

export default function RadhaKrishnaSketch3D() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const scenes = sketchData.scenes;
  const active = scenes[sceneIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % scenes.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [playing, scenes.length]);

  const progressPct = ((sceneIdx + 1) / scenes.length) * 100;

  return (
    <section className="w-full bg-[#faf7f2] text-[#1a1412] border-b border-gray-200">
      <SectionHeader
        number="11"
        title="RADHA-KRISHNA 9-SCENE VIDEO"
        description=""
      />

      <div className="w-full">
        <div
          className={`relative w-full h-[75vh] sm:h-[85vh] overflow-hidden transition-colors duration-1000 ${
            active.night
              ? "bg-gradient-to-b from-[#0E172E] via-[#172347] to-[#231E3A]"
              : "bg-gradient-to-b from-[#FAF5EB] via-[#F5EBD8] to-[#EFE0C8]"
          }`}
        >
          <Canvas camera={{ position: [0, 0, 5.6], fov: 48 }}>
            <FrameScene3D imageUrl={SCENE_IMAGES[sceneIdx]} />
          </Canvas>

          {/* Playback Bar */}
          <div className="absolute bottom-5 inset-x-6 sm:inset-x-12 z-20 flex flex-col gap-2">
            <div className="w-full h-1 rounded-full bg-black/20 overflow-hidden">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-[#C8A25A] transition-all duration-500"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white drop-shadow">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-sm cursor-pointer"
              >
                {playing ? "Pause ❚❚" : "Play ▶"}
              </button>
              <span>
                Scene {active.id} / {scenes.length} · {active.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSceneIdx(0);
                  setPlaying(true);
                }}
                className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-sm cursor-pointer"
              >
                Replay ↺
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
