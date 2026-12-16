"use client";

import React, { useRef } from "react";

export const CATEGORIES = [
  "WELCOME GATE",
  "HERO / WEDDING INTRODUCTION",
  "WEDDING ANNOUNCEMENT",
  "BRIDE & GROOM INTRODUCTION",
  "OUR STORY",
  "WEDDING COUNTDOWN",
  "WEDDING EVENTS",
  "EVENT DETAILS",
  "WEDDING PHOTO GALLERY",
  "VENUE & LOCATION",
  "RSVP SECTION",
  "WEDDING WISHES",
  "THANK YOU / CLOSING SECTION",
] as const;

export type Category = (typeof CATEGORIES)[number];

interface NavbarProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export default function Navbar({ activeCategory, onSelectCategory }: NavbarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (amount: number) => {
    scrollRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="flex items-center px-4 lg:px-8 py-1.5 w-full max-w-[1920px] mx-auto gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectCategory("WELCOME GATE")}
          className="flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span className="inline-flex items-center justify-center bg-black text-white text-[10px] font-black tracking-widest px-1.5 py-0.5">
            UI
          </span>
          <h1 className="text-xs xl:text-sm font-black uppercase tracking-[0.2em] text-black whitespace-nowrap">
            UI LIBRARY
          </h1>
        </button>

        {/* Scroll Left */}
        <button
          type="button"
          onClick={() => scrollByAmount(-240)}
          aria-label="Scroll left"
          className="hidden sm:inline-flex items-center justify-center w-6 h-6 text-gray-400 hover:text-black transition-colors shrink-0 cursor-pointer"
        >
          ‹
        </button>

        {/* Category Tabs */}
        <nav
          ref={scrollRef}
          className="flex items-center gap-5 overflow-x-auto no-scrollbar flex-1 py-1"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`text-[11px] xl:text-xs font-bold uppercase tracking-wider whitespace-nowrap pb-1 transition-colors cursor-pointer ${
                  isActive
                    ? "text-black font-extrabold border-b-2 border-black"
                    : "text-gray-500 hover:text-black border-b-2 border-transparent"
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* Scroll Right */}
        <button
          type="button"
          onClick={() => scrollByAmount(240)}
          aria-label="Scroll right"
          className="hidden sm:inline-flex items-center justify-center w-6 h-6 text-gray-400 hover:text-black transition-colors shrink-0 cursor-pointer"
        >
          ›
        </button>
      </div>
    </header>
  );
}
