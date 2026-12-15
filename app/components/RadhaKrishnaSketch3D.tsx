"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import SectionHeader from "./SectionHeader";
import sketchData from "../data/radhaKrishnaSketch.json";

function SketchIllustration({ sceneId, night }: { sceneId: number; night: boolean }) {
  const stroke = night ? "#e6c373" : "#4a3425";
  const accent = night ? "#ffb347" : "#d96b82";

  return (
    <svg
      viewBox="0 0 400 220"
      className="w-full max-w-[440px] h-48 sm:h-56 mx-auto drop-shadow-sm"
    >
      {sceneId === 1 && (
        /* Nagara Temple + Red Flag + Lotus Pond Sketch */
        <g stroke={stroke} strokeWidth="1.8" fill="none" strokeLinecap="round">
          <path d="M160 175 L165 95 L200 35 L235 95 L240 175 Z" fill="#f3d8a8" fillOpacity="0.45" />
          <line x1="200" y1="35" x2="200" y2="18" />
          <polygon points="200,18 222,24 200,30" fill="#c93b3b" stroke="#c93b3b" />
          <path d="M90 185 Q200 175 310 185" stroke="#3A9BA5" strokeWidth="2.5" />
          <ellipse cx="140" cy="192" rx="18" ry="6" fill="#e88ca5" fillOpacity="0.6" />
          <ellipse cx="260" cy="192" rx="18" ry="6" fill="#e88ca5" fillOpacity="0.6" />
        </g>
      )}
      {sceneId === 2 && (
        /* Ganesha Emblem Sketch */
        <g stroke={stroke} strokeWidth="1.8" fill="none">
          <circle cx="200" cy="105" r="54" fill="#f7e3b5" fillOpacity="0.4" />
          <path d="M185 85 Q200 65 215 85 Q225 110 205 125 Q195 135 208 142" strokeWidth="2.4" />
          <ellipse cx="200" cy="165" rx="44" ry="10" fill="#e88ca5" fillOpacity="0.55" />
        </g>
      )}
      {(sceneId === 3 || sceneId === 4) && (
        /* Reaching Hands + Peacock Feather Sketch */
        <g stroke={stroke} strokeWidth="1.8" fill="none">
          <path d="M70 130 Q130 115 178 122" fill="#f5d0b5" fillOpacity="0.5" />
          <path d="M330 130 Q270 115 222 122" fill="#7aa6d6" fillOpacity="0.5" />
          <ellipse cx="215" cy="95" rx="12" ry="20" fill="#2e8b7a" fillOpacity="0.65" />
          <circle cx="215" cy="92" r="5" fill="#1e47b8" />
        </g>
      )}
      {sceneId === 5 && (
        /* Haldi Jhula Swing Sketch */
        <g stroke={stroke} strokeWidth="1.8" fill="none">
          <line x1="145" y1="30" x2="145" y2="145" />
          <line x1="255" y1="30" x2="255" y2="145" />
          <rect x="135" y="145" width="130" height="12" rx="4" fill="#c89a58" fillOpacity="0.6" />
          <circle cx="180" cy="115" r="16" fill="#f5c242" fillOpacity="0.6" />
          <circle cx="220" cy="115" r="16" fill="#5da9e9" fillOpacity="0.6" />
        </g>
      )}
      {sceneId === 6 && (
        /* Mehendi Garden & Peacock Sketch */
        <g stroke={stroke} strokeWidth="1.8" fill="none">
          <path d="M120 175 L120 75 Q200 45 280 75 L280 175" fill="#f7d6e0" fillOpacity="0.35" />
          <circle cx="200" cy="150" r="24" fill="#2e8b7a" fillOpacity="0.5" />
          <path d="M200 150 L215 125" strokeWidth="2.4" />
        </g>
      )}
      {sceneId === 7 && (
        /* Sangeet Starry Boat & Lanterns Sketch */
        <g stroke={stroke} strokeWidth="1.8" fill="none">
          <rect x="120" y="35" width="18" height="26" rx="4" fill="#ffb347" fillOpacity="0.7" />
          <rect x="260" y="25" width="18" height="26" rx="4" fill="#ffb347" fillOpacity="0.7" />
          <path d="M120 155 Q200 185 280 155 Z" fill="#c89a58" fillOpacity="0.65" />
          <circle cx="180" cy="135" r="14" fill="#e88ca5" fillOpacity="0.6" />
          <circle cx="220" cy="135" r="14" fill="#5da9e9" fillOpacity="0.6" />
        </g>
      )}
      {sceneId === 8 && (
        /* Wedding Varmala Sketch */
        <g stroke={stroke} strokeWidth="1.8" fill="none">
          <circle cx="170" cy="110" r="22" fill="#e87a90" fillOpacity="0.55" />
          <circle cx="230" cy="110" r="22" fill="#f5c26b" fillOpacity="0.55" />
          <path d="M170 132 Q200 160 230 132" stroke={accent} strokeWidth="3" />
        </g>
      )}
      {sceneId === 9 && (
        /* Reception Flute & Dance Sketch */
        <g stroke={stroke} strokeWidth="1.8" fill="none">
          <line x1="140" y1="105" x2="220" y2="95" stroke="#e6c373" strokeWidth="3.5" />
          <path d="M210 155 L235 100 L260 155 Z" fill="#c8a2e8" fillOpacity="0.55" />
          <circle cx="235" cy="85" r="12" fill="#f5d0b5" fillOpacity="0.6" />
        </g>
      )}
    </svg>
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
        title="RADHA-KRISHNA COLOR SKETCH VIDEO"
        description=""
      />

      <div className="w-full">
        <div
          className={`relative w-full h-[75vh] sm:h-[85vh] overflow-hidden flex flex-col items-center justify-center px-6 transition-colors duration-1000 ${
            active.night
              ? "bg-gradient-to-b from-[#0E172E] via-[#172347] to-[#231E3A] text-[#FAF5EB]"
              : "bg-gradient-to-b from-[#FAF5EB] via-[#F5EBD8] to-[#EFE0C8] text-[#4a3425]"
          }`}
        >
          {/* Ambient 3D Sparkles */}
          <div className="pointer-events-none absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <Sparkles
                count={65}
                scale={[10, 6, 3]}
                size={2.2}
                speed={0.35}
                color={active.night ? "#ffd580" : "#C8A25A"}
              />
            </Canvas>
          </div>

          {/* Animated Color-Sketch Stage */}
          <div className="relative z-10 w-full max-w-[640px] text-center">
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.24em] uppercase opacity-80">
              SCENE {active.id} OF {scenes.length} · {active.name}
            </p>

            <div className="my-4 transition-all duration-700">
              <SketchIllustration sceneId={active.id} night={active.night} />
            </div>

            <p className="font-mono text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#C8A25A]">
              {active.kicker}
            </p>
            <h3 className="mt-2 font-serif italic text-3xl sm:text-5xl">
              {active.heading}
            </h3>
            <p className="mt-2 font-serif text-xs sm:text-sm opacity-85 max-w-md mx-auto">
              {active.sub}
            </p>
          </div>

          {/* Video Playback Bar */}
          <div className="absolute bottom-5 inset-x-6 sm:inset-x-12 z-20 flex flex-col gap-2">
            <div className="w-full h-1 rounded-full bg-black/15 overflow-hidden">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-[#C8A25A] transition-all duration-500"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-3 py-1 rounded-full bg-black/15 backdrop-blur-sm cursor-pointer"
              >
                {playing ? "Pause ❚❚" : "Play ▶"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSceneIdx(0);
                  setPlaying(true);
                }}
                className="px-3 py-1 rounded-full bg-black/15 backdrop-blur-sm cursor-pointer"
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
