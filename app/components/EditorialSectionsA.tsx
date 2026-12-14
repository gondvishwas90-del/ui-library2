"use client";

import React, { useState } from "react";
import SectionHeader from "./SectionHeader";

export default function EditorialSectionsA() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [curtainOpen, setCurtainOpen] = useState(false);

  return (
    <div className="flex flex-col">
      {/* 01 — CINEMATIC EDITORIAL */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="01"
          title="CINEMATIC EDITORIAL"
          description="Full-bleed editorial hero with massive typography and parallax fashion imagery"
        />
        <div className="relative min-h-[78vh] flex flex-col justify-between px-6 lg:px-14 py-12 overflow-hidden bg-[#f7f7f5]">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500 z-10">
            <span>SPRING / SUMMER 26</span>
            <span>PARIS / MILAN / TOKYO</span>
          </div>

          <div className="relative z-10 my-auto py-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-6xl sm:text-8xl xl:text-[110px] font-black uppercase leading-[0.88] tracking-tighter text-black">
                SILENT
                <br />
                ELEGANCE
              </h2>
              <p className="mt-6 max-w-md text-sm text-gray-600 leading-relaxed">
                Minimalist tailoring meets architectural proportion. A study in
                monochrome restraint and fluid movement.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="px-7 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors cursor-pointer">
                  EXPLORE COLLECTION
                </button>
                <button className="px-7 py-3.5 border border-black text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors cursor-pointer">
                  WATCH FILM
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden bg-neutral-200 group">
                <img
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80"
                  alt="Silent Elegance"
                  className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — SPLIT EDITORIAL */}
      <section className="w-full bg-black text-white border-b border-white/15">
        <SectionHeader
          number="02"
          title="SPLIT EDITORIAL"
          description="Dual-column collection split with high-contrast editorial cards"
          dark
        />
        <div className="px-6 lg:px-14 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <h2 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter">
              DUAL NATURE
            </h2>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
              EXPLORE THE FALL 2026 COLLECTIONS
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                label: "COLLECTION 01: WOMEN",
                img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
              },
              {
                label: "COLLECTION 02: MEN",
                img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
              },
            ].map((col) => (
              <div
                key={col.label}
                className="group relative aspect-[4/5] overflow-hidden bg-neutral-900 cursor-pointer"
              >
                <img
                  src={col.img}
                  alt={col.label}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
                    {col.label}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    DISCOVER →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — ARCHITECTURAL FRAME */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="03"
          title="ARCHITECTURAL FRAME"
          description="Framed gallery exhibition layout with sculptural proportions"
        />
        <div className="px-6 lg:px-14 py-20 flex flex-col items-center text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-500">
            EXHIBITION 03
          </span>
          <h2 className="mt-3 text-5xl sm:text-7xl font-black uppercase tracking-tight">
            CRAFT &amp; SPACE
          </h2>
          <div className="mt-10 w-full max-w-4xl p-4 sm:p-8 border border-black/15 bg-neutral-50">
            <div className="aspect-[16/9] overflow-hidden bg-neutral-200">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
                alt="Architectural Frame"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.25em]">
                SCULPTURAL PROPORTIONS
              </span>
              <button className="text-xs font-extrabold uppercase tracking-[0.2em] border-b-2 border-black pb-0.5 hover:opacity-70 cursor-pointer">
                ENTER GALLERY
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — LIGHT SWEEP PRODUCT EDITORIAL */}
      <section className="w-full bg-black text-white border-b border-white/15">
        <SectionHeader
          number="04"
          title="LIGHT SWEEP PRODUCT EDITORIAL"
          description="Animated specular light sweep across studio product showcase"
          dark
        />
        <div className="relative px-6 lg:px-14 py-24 overflow-hidden flex flex-col items-center text-center">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="animate-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">
            STUDIO COLLECTION
          </span>
          <h2 className="mt-4 text-5xl sm:text-8xl font-black uppercase tracking-tighter">
            THE NEW ESSENTIALS
          </h2>
          <div className="mt-8 flex gap-4">
            <button className="px-8 py-3.5 bg-white text-black text-xs font-extrabold uppercase tracking-[0.2em] hover:bg-gray-200 transition-colors cursor-pointer">
              SHOP NOW
            </button>
            <button className="px-8 py-3.5 border border-white/40 text-white text-xs font-extrabold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors cursor-pointer">
              DISCOVER
            </button>
          </div>
        </div>
      </section>

      {/* 05 — EDITORIAL MAGAZINE COVER */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="05"
          title="EDITORIAL MAGAZINE COVER"
          description="Print-inspired magazine masthead with numbered table of contents"
        />
        <div className="px-6 lg:px-14 py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.25em] border-b border-black pb-3">
              <span>ISSUE NO. 05</span>
              <span>OCTOBER 2026</span>
            </div>
            <h2 className="text-6xl sm:text-8xl font-black uppercase tracking-tighter leading-none">
              VANGUARD
            </h2>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gray-600">
              THE NEW SILHOUETTE
            </p>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {[
                "01 / ARCHITECTURAL DRAPING",
                "02 / MONOCHROME STUDIES",
                "03 / TOKYO STREET ARCHIVE",
                "04 / ATELIER CRAFTSMANSHIP",
              ].map((item) => (
                <div
                  key={item}
                  className="py-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider hover:pl-2 transition-all cursor-pointer"
                >
                  <span>{item}</span>
                  <span>→</span>
                </div>
              ))}
            </div>
            <button className="text-xs font-black uppercase tracking-[0.25em] border-b-2 border-black pb-1 cursor-pointer">
              READ ISSUE →
            </button>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] max-w-md mx-auto overflow-hidden bg-neutral-100">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80"
                alt="Vanguard Magazine Cover"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 06 — KINETIC TYPOGRAPHY EDITORIAL */}
      <section className="w-full bg-black text-white border-b border-white/15 overflow-hidden">
        <SectionHeader
          number="06"
          title="KINETIC TYPOGRAPHY EDITORIAL"
          description="Endless horizontal marquee with oversized kinetic display type"
          dark
        />
        <div className="py-20 space-y-6">
          <div className="overflow-hidden">
            <div className="animate-marquee text-6xl sm:text-8xl font-black uppercase tracking-tighter whitespace-nowrap">
              <span className="mx-6">KINETIC —</span>
              <span className="mx-6 text-white/30">ENERGY —</span>
              <span className="mx-6">KINETIC —</span>
              <span className="mx-6 text-white/30">ENERGY —</span>
              <span className="mx-6">KINETIC —</span>
              <span className="mx-6 text-white/30">ENERGY —</span>
            </div>
          </div>
          <div className="overflow-hidden">
            <div className="animate-marquee-fast text-4xl sm:text-6xl font-black uppercase tracking-widest whitespace-nowrap text-white/60">
              <span className="mx-6">MOTION IN FORM •</span>
              <span className="mx-6">AVANT GARDE •</span>
              <span className="mx-6">MOTION IN FORM •</span>
              <span className="mx-6">AVANT GARDE •</span>
            </div>
          </div>
        </div>
      </section>

      {/* 07 — EDITORIAL ORBIT */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="07"
          title="EDITORIAL ORBIT"
          description="Circular orbital typography ring surrounding focal editorial visual"
        />
        <div className="py-20 px-6 flex flex-col items-center justify-center relative">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-black/15 flex items-center justify-center">
            <div className="animate-orbit absolute inset-2 rounded-full border border-dashed border-black/25" />
            <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=700&q=80"
                alt="Editorial Orbit"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 08 — CINEMATIC LAYERED GALLERY */}
      <section className="w-full bg-black text-white border-b border-white/15">
        <SectionHeader
          number="08"
          title="CINEMATIC LAYERED GALLERY"
          description="Overlapping depth-layered editorial photography"
          dark
        />
        <div className="px-6 lg:px-14 py-20 grid md:grid-cols-3 gap-6 items-center">
          {[
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
          ].map((src, idx) => (
            <div
              key={src}
              className={`aspect-[3/4] overflow-hidden bg-neutral-900 border border-white/10 transition-transform duration-500 hover:-translate-y-2 ${
                idx === 1 ? "md:-translate-y-6" : ""
              }`}
            >
              <img src={src} alt={`Layer ${idx + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* 09 — KINETIC CURTAIN / STAGE */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="09"
          title="KINETIC CURTAIN / STAGE"
          description="Interactive split-curtain reveal stage"
        />
        <div className="px-6 lg:px-14 py-16">
          <div
            onClick={() => setCurtainOpen(!curtainOpen)}
            className="relative h-80 sm:h-96 overflow-hidden bg-black text-white flex items-center justify-center cursor-pointer select-none"
          >
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80"
              alt="Stage Reveal"
              className="absolute inset-0 w-full h-full object-cover opacity-75"
            />
            <div
              className={`absolute inset-y-0 left-0 w-1/2 bg-neutral-950 transition-transform duration-700 ${
                curtainOpen ? "-translate-x-full" : "translate-x-0"
              }`}
            />
            <div
              className={`absolute inset-y-0 right-0 w-1/2 bg-neutral-950 transition-transform duration-700 ${
                curtainOpen ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <div className="relative z-10 text-center px-4">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300">
                {curtainOpen ? "STAGE OPEN" : "CLICK TO REVEAL"}
              </p>
              <h2 className="mt-2 text-3xl sm:text-5xl font-black uppercase tracking-tight">
                THEATRICAL STAGE
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* 10 — INTERACTIVE 3D EDITORIAL */}
      <section className="w-full bg-black text-white border-b border-white/15">
        <SectionHeader
          number="10"
          title="INTERACTIVE 3D EDITORIAL"
          description="Cursor-responsive 3D perspective card with THE DETAIL focus"
          dark
        />
        <div className="px-6 lg:px-14 py-20 flex flex-col items-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">
            THE DETAIL
          </span>
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
              const y = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
              setTilt({ x, y });
            }}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{
              transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
            }}
            className="w-full max-w-xl aspect-[16/10] bg-neutral-900 border border-white/20 overflow-hidden transition-transform duration-200 ease-out relative"
          >
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=80"
              alt="The Detail"
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute bottom-5 left-5">
              <p className="text-xs font-black uppercase tracking-[0.25em]">
                MOVE CURSOR TO TILT
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
