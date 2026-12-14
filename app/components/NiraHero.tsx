"use client";

import React, { useState } from "react";
import SectionHeader from "./SectionHeader";
import niraData from "../data/niraHero.json";

type SceneId = "hero" | "ingredients" | "hand" | "pedestal";

const SCENES: { id: SceneId; label: string }[] = [
  { id: "hero", label: "01 Lake" },
  { id: "ingredients", label: "02 Ingredients" },
  { id: "hand", label: "03 Palm & Reviews" },
  { id: "pedestal", label: "04 Pedestal" },
];

export default function NiraHero() {
  const [scene, setScene] = useState<SceneId>("hero");
  const [bagCount, setBagCount] = useState(0);

  const base = niraData.assetsBase;
  const kf = niraData.keyframes[scene];
  const isDark = scene === "pedestal";

  return (
    <section className="w-full bg-[#efece6] text-[#25231f] border-b border-gray-200">
      <SectionHeader
        number="02"
        title="NIRA — AYURVEDIC HAIR OIL"
        description="4-scene storytelling stage: misty lake, ingredient orbit, open palm with reviews & dark pedestal"
      />

      <div className="relative w-full h-[760px] overflow-hidden select-none bg-[#efece6]">
        {/* Top Nav */}
        <header
          className={`relative z-30 flex items-center justify-between px-6 lg:px-12 h-16 transition-colors duration-500 ${
            isDark ? "text-[#f4efe6]" : "text-[#25231f]"
          }`}
        >
          <span className="text-2xl font-light tracking-[0.18em] font-serif">
            {niraData.brand}
          </span>

          <nav className="hidden md:flex items-center justify-between w-full max-w-[600px] text-xs font-medium tracking-wider uppercase">
            {niraData.nav.map((item) => (
              <span key={item} className="cursor-pointer hover:opacity-70">
                {item}
              </span>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setBagCount((c) => c + 1)}
            className="text-xs font-medium tracking-wider uppercase cursor-pointer"
          >
            Bag ({bagCount})
          </button>
        </header>

        {/* Scene Switcher Pills */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-black/25 backdrop-blur-md px-2 py-1 rounded-full">
          {SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScene(s.id)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
                scene === s.id
                  ? "bg-[#f4efe6] text-[#25231f]"
                  : "text-[#f4efe6]/85 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Stage (1456 / 813 aspect-ratio) */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <div className="relative w-full h-full max-w-[1456px] max-h-[813px] aspect-[1456/813]">
            {/* Lake Layer */}
            <img
              src={`${base}lake.jpg`}
              alt="Misty lake with flat dark rock"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                scene === "hero" ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Hand Layer */}
            <img
              src={`${base}hand.jpg`}
              alt="Cupped open palm"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                scene === "hand" ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Pedestal Layer */}
            <div
              className={`absolute inset-0 transition-opacity duration-700 ${
                scene === "pedestal" ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={`${base}pedestal.jpg`}
                alt="Turned-wood pedestal in dark room"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />
            </div>

            {/* NIRA Watermark (Scene 01) */}
            <div
              className={`pointer-events-none absolute inset-x-0 top-[9%] text-center font-serif font-light text-[18vw] lg:text-[220px] leading-none tracking-[0.06em] text-[#463e34]/15 transition-opacity duration-700 ${
                scene === "hero" ? "opacity-100" : "opacity-0"
              }`}
            >
              {niraData.brand}
            </div>

            {/* Ingredient Badges (Scene 02) */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                scene === "ingredients"
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              {niraData.ingredients.map((ing) => (
                <div
                  key={ing.name}
                  style={{ left: `${ing.x}%`, top: `${ing.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center w-28 sm:w-32"
                >
                  <img
                    src={`${base}${ing.img}`}
                    alt={ing.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shadow-md"
                  />
                  <span className="mt-1.5 text-xs sm:text-sm font-semibold text-[#25231f]">
                    {ing.name}
                  </span>
                  <span className="text-[11px] text-[#7d776d]">{ing.line}</span>
                </div>
              ))}
            </div>

            {/* Reviews Column (Scene 03) */}
            <div
              className={`absolute left-[6%] sm:left-[11.5%] top-[19%] w-[260px] sm:w-[320px] flex flex-col gap-5 transition-all duration-700 ${
                scene === "hand"
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-6 pointer-events-none"
              }`}
            >
              {niraData.reviews.map((rev) => (
                <div key={rev.author} className="flex items-start gap-3">
                  <div
                    style={{ backgroundColor: rev.color }}
                    className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-[#f4efe6] font-semibold text-sm"
                  >
                    {rev.initial}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#25231f]">
                      &ldquo;{rev.title}&rdquo; — {rev.author}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#7d776d] leading-snug">
                      {rev.line}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Final Copy (Scene 04) */}
            <div
              className={`absolute inset-x-0 top-[9%] flex flex-col items-center text-center px-4 transition-all duration-700 ${
                scene === "pedestal"
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#cdbf9f]">
                {niraData.finalScene.eyebrow}
              </span>
              <h2 className="mt-2 font-serif font-light text-4xl sm:text-6xl text-[#f4efe6] leading-tight">
                {niraData.finalScene.headingLine1}
                <br />
                <em className="italic">{niraData.finalScene.headingLine2}</em>
              </h2>
              <button
                type="button"
                onClick={() => setBagCount((c) => c + 1)}
                className="mt-5 px-7 py-2.5 rounded-full bg-[#b89a63] text-[#0d0c0a] text-xs font-semibold tracking-wider uppercase hover:bg-[#cbb07b] transition-colors cursor-pointer"
              >
                {niraData.finalScene.cta}
              </button>
            </div>

            {/* Bottle */}
            <img
              src={`${base}bottle.png`}
              alt="NIRA Bhringraj Hair Oil bottle"
              style={{
                left: `${kf.x * 100}%`,
                top: `${kf.y * 100}%`,
                height: `${kf.h * 100}%`,
                transform: "translate(-50%, -100%)",
              }}
              className="absolute w-auto aspect-[364/1017] drop-shadow-[0_14px_20px_rgba(0,0,0,0.22)] transition-all duration-700 ease-in-out pointer-events-none"
            />

            {/* Hand Front Overlay (Scene 03) */}
            <img
              src={`${base}hand-front.png`}
              alt=""
              style={{
                left: "43.986%",
                top: "70.813%",
                width: "12.234%",
                height: "18.103%",
              }}
              className={`absolute pointer-events-none transition-opacity duration-500 ${
                scene === "hand" ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>

        {/* Bottom Footer */}
        <footer
          className={`absolute bottom-0 inset-x-0 z-30 flex items-center justify-between px-6 lg:px-12 h-12 text-xs font-medium transition-colors duration-500 ${
            isDark ? "text-[#f4efe6]/85" : "text-[#25231f]/80"
          }`}
        >
          <span>{niraData.footer.left}</span>
          <span>
            {isDark ? niraData.footer.rightDark : niraData.footer.rightLight}
          </span>
        </footer>
      </div>
    </section>
  );
}
