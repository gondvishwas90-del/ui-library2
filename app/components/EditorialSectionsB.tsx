"use client";

import React, { useState } from "react";
import SectionHeader from "./SectionHeader";

export default function EditorialSectionsB() {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [initialized, setInitialized] = useState(false);

  const accordionItems = [
    {
      num: "01",
      title: "SILK & SATIN",
      img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    },
    {
      num: "02",
      title: "UNSTRUCTURED",
      img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    },
    {
      num: "03",
      title: "MONOCHROME",
      img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
    },
    {
      num: "04",
      title: "AVANT-GARDE",
      img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const orbitImages = [
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=400&q=80",
  ];

  return (
    <div className="flex flex-col">
      {/* 11 — INTERACTIVE MAGNETIC CANVAS */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="11"
          title="INTERACTIVE MAGNETIC CANVAS"
          description="Tactile magnetic surface with responsive focal elements"
        />
        <div className="px-6 lg:px-14 py-20 flex flex-col items-center justify-center bg-neutral-50">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl">
            {["FORM", "SPACE", "LIGHT", "SHADOW"].map((word) => (
              <div
                key={word}
                className="h-32 border border-black/15 bg-white flex items-center justify-center text-xs font-black uppercase tracking-[0.25em] hover:bg-black hover:text-white hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                {word}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 — PREMIUM ANIMATED HERO */}
      <section className="w-full bg-black text-white border-b border-white/15">
        <SectionHeader
          number="12"
          title="PREMIUM ANIMATED HERO"
          description="High-impact dark hero with pill CTA and showreel trigger"
          dark
        />
        <div className="px-6 lg:px-14 py-24 flex flex-col items-center text-center">
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tighter max-w-4xl">
            DESIGNED FOR THE BOLD
          </h2>
          <p className="mt-5 max-w-lg text-sm text-gray-400">
            Precision-crafted digital experiences with fluid motion and
            uncompromising editorial clarity.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button className="px-8 py-3.5 rounded-full bg-white text-black text-xs font-extrabold uppercase tracking-[0.2em] hover:bg-gray-200 transition-colors cursor-pointer">
              Get Started
            </button>
            <button className="px-8 py-3.5 rounded-full border border-white/30 text-white text-xs font-extrabold uppercase tracking-[0.2em] hover:bg-white/10 transition-colors cursor-pointer">
              VIEW SHOWREEL
            </button>
          </div>
        </div>
      </section>

      {/* 13 — LIQUID MAGNETIC DISTORTION */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="13"
          title="LIQUID MAGNETIC DISTORTION"
          description="Fluid organic hover distortion across editorial imagery"
        />
        <div className="px-6 lg:px-14 py-20 flex justify-center">
          <div className="group relative w-full max-w-3xl aspect-[16/9] overflow-hidden rounded-2xl bg-neutral-200">
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80"
              alt="Liquid Distortion"
              className="w-full h-full object-cover group-hover:scale-110 group-hover:skew-x-1 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-xs font-black uppercase tracking-[0.3em]">
                FLUID MOTION
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 14 — EXPERIMENTAL KINETIC LAYERED */}
      <section className="w-full bg-black text-white border-b border-white/15">
        <SectionHeader
          number="14"
          title="EXPERIMENTAL KINETIC LAYERED"
          description="Staggered kinetic typography overlapping editorial frames"
          dark
        />
        <div className="px-6 lg:px-14 py-24 relative overflow-hidden flex items-center justify-center">
          <h2 className="text-6xl sm:text-9xl font-black uppercase tracking-tighter text-white/10 select-none">
            EXPERIMENTAL
          </h2>
          <div className="absolute z-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-gray-400">
              LAYERED REALITY
            </p>
            <p className="mt-2 text-2xl sm:text-4xl font-black uppercase tracking-tight">
              KINETIC FORM 14
            </p>
          </div>
        </div>
      </section>

      {/* 15 — IMMERSIVE 3D MOTION */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="15"
          title="IMMERSIVE 3D MOTION"
          description="Spatial depth cards with smooth perspective transitions"
        />
        <div className="px-6 lg:px-14 py-20 grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {["DEPTH 01", "DEPTH 02", "DEPTH 03"].map((item) => (
            <div
              key={item}
              className="aspect-square border border-black/15 bg-neutral-50 flex items-center justify-center text-xs font-black uppercase tracking-[0.25em] hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* 16 — EXPERIMENTAL SLICED IMAGE */}
      <section className="w-full bg-black text-white border-b border-white/15">
        <SectionHeader
          number="16"
          title="EXPERIMENTAL SLICED IMAGE"
          description="Vertical sliced-strip image composition with staggered hover"
          dark
        />
        <div className="px-6 lg:px-14 py-20 flex justify-center">
          <div className="grid grid-cols-4 gap-2 w-full max-w-3xl h-80">
            {[0, 1, 2, 3].map((slice) => (
              <div
                key={slice}
                className="overflow-hidden bg-neutral-900 hover:-translate-y-3 transition-transform duration-500"
              >
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
                  alt={`Slice ${slice + 1}`}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: `${slice * 33}% center` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 17 — MULTI-LAYER PARALLAX FLOAT */}
      <section className="w-full bg-white text-black border-b border-gray-200 overflow-hidden">
        <SectionHeader
          number="17"
          title="MULTI-LAYER PARALLAX FLOAT"
          description="Avant-garde floating editorial with continuous fashion marquee"
        />
        <div className="py-16">
          <div className="px-6 lg:px-14 flex flex-col items-center text-center">
            <h2 className="text-5xl sm:text-8xl font-black uppercase tracking-tighter">
              AVANT GARDE
            </h2>
            <button className="mt-6 px-7 py-3 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 cursor-pointer">
              VIEW COLLECTION
            </button>
          </div>
          <div className="mt-14 border-y border-black/15 py-4 overflow-hidden">
            <div className="animate-marquee text-xs font-extrabold uppercase tracking-[0.3em] whitespace-nowrap">
              <span className="mx-6">
                FUTURE OF FASHION • HAUTE COUTURE • DIGITAL REVOLUTION •
              </span>
              <span className="mx-6">
                FUTURE OF FASHION • HAUTE COUTURE • DIGITAL REVOLUTION •
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 18 — INTERACTIVE SPOTLIGHT REVEAL */}
      <section className="w-full bg-black text-white border-b border-white/15">
        <SectionHeader
          number="18"
          title="INTERACTIVE SPOTLIGHT REVEAL"
          description="Cursor-tracking radial spotlight mask reveal"
          dark
        />
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setSpotlight({ x, y });
          }}
          className="relative px-6 lg:px-14 py-28 overflow-hidden flex flex-col items-center text-center cursor-crosshair"
          style={{
            background: `radial-gradient(circle 260px at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.16), rgba(0,0,0,0.98))`,
          }}
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">
            NO. 18 PARIS 2026
          </span>
          <h2 className="mt-3 text-4xl sm:text-7xl font-black uppercase tracking-tight">
            SPRING SUMMER ARCHIVE
          </h2>
          <button className="mt-8 px-7 py-3 border border-white/40 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors cursor-pointer">
            DISCOVER
          </button>
        </div>
      </section>

      {/* 19 — HORIZONTAL ACCORDION GALLERY */}
      <section className="w-full bg-white text-black border-b border-gray-200">
        <SectionHeader
          number="19"
          title="HORIZONTAL ACCORDION GALLERY"
          description="4-column expanding editorial accordion"
        />
        <div className="px-6 lg:px-14 py-16">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.25em] text-gray-500 mb-6">
            THE COLLECTION
          </h2>
          <div className="flex flex-col md:flex-row gap-3 h-[420px]">
            {accordionItems.map((item, idx) => {
              const isOpen = activeAccordion === idx;
              return (
                <div
                  key={item.num}
                  onMouseEnter={() => setActiveAccordion(idx)}
                  onClick={() => setActiveAccordion(idx)}
                  className={`relative overflow-hidden cursor-pointer transition-all duration-500 bg-neutral-900 text-white ${
                    isOpen ? "flex-[3]" : "flex-1"
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <span className="text-[11px] font-mono text-gray-300">
                      {item.num}
                    </span>
                    <p className="text-sm font-black uppercase tracking-[0.2em]">
                      {item.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 20 — ORBITAL IMAGE GALLERY */}
      <section className="w-full bg-black text-white">
        <SectionHeader
          number="20"
          title="ORBITAL IMAGE GALLERY"
          description="6-image rotating orbital ring with system telemetry"
          dark
        />
        <div className="px-6 lg:px-14 py-20 flex flex-col items-center text-center relative overflow-hidden">
          <div className="w-full max-w-5xl flex items-center justify-between text-[10px] font-mono text-gray-400 mb-10">
            <span>SYSTEM_020</span>
            <span>LAT: 34.0522 / LONG: -118.2437</span>
            <span className="text-emerald-400">[ SYSTEM ONLINE ]</span>
          </div>

          <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
            <div className="animate-orbit absolute inset-0">
              {orbitImages.map((src, i) => {
                const angle = (i * 360) / orbitImages.length;
                return (
                  <div
                    key={src}
                    style={{
                      transform: `rotate(${angle}deg) translate(135px) rotate(-${angle}deg)`,
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-white/30"
                  >
                    <img
                      src={src}
                      alt={`Orbit ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}
            </div>
            <div className="relative z-10 text-center">
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
                {initialized ? "SYSTEM ACTIVE" : "NEO RENAISSANCE"}
              </h2>
              <button
                type="button"
                onClick={() => setInitialized(!initialized)}
                className="mt-4 px-6 py-2.5 bg-white text-black text-[11px] font-black uppercase tracking-[0.25em] hover:bg-gray-200 transition-colors cursor-pointer"
              >
                {initialized ? "RESET" : "INITIALIZE"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
