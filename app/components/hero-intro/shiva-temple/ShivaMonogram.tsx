"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ShivaMonogramProps {
  leftChar: string;
  rightChar: string;
  className?: string;
}

export default function ShivaMonogram({
  leftChar,
  rightChar,
  className = "",
}: ShivaMonogramProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none relative inline-flex items-center justify-center select-none ${className}`}
      aria-label={`${leftChar}${rightChar} couple monogram`}
    >
      {/* Crescent Moon Crest */}
      <svg
        viewBox="0 0 36 22"
        className="absolute -top-[4.2cqw] left-1/2 h-[4.5cqw] w-[7.2cqw] -translate-x-[35%] drop-shadow"
        aria-hidden="true"
      >
        <path
          d="M6 12 C12 20, 26 20, 32 10 C25 14, 13 14, 6 12 Z"
          fill="#fbf7ee"
        />
      </svg>

      {/* Blue Devanagari Left + Crimson Serif Right */}
      <div className="flex items-baseline leading-none drop-shadow-[0_3px_8px_rgba(12,35,64,0.3)]">
        <span className="st-font-devanagari -mr-[0.8cqw] bg-gradient-to-b from-[#3f9be8] to-[#1a5aa6] bg-clip-text text-[14cqw] font-bold text-transparent">
          {leftChar}
        </span>
        <span className="st-font-serif bg-gradient-to-b from-[#d93640] to-[#8f1219] bg-clip-text text-[14.5cqw] font-bold text-transparent">
          {rightChar}
        </span>
      </div>

      {/* Rudraksha Mala Accent Beads down Center Stem */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[15%] flex -translate-x-[65%] flex-col items-center gap-[0.65cqw]"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="h-[1.3cqw] w-[1.3cqw] rounded-full border border-[#4a200d] bg-gradient-to-br from-[#a8552b] to-[#5a260e] shadow-xs"
          />
        ))}
      </div>

      {/* Damaru + Pink Lotus Accents at Base */}
      <svg
        viewBox="0 0 80 28"
        className="absolute -bottom-[2.4cqw] left-1/2 h-[4.8cqw] w-[14cqw] -translate-x-[42%]"
        aria-hidden="true"
      >
        {/* Damaru */}
        <g transform="translate(18, 4)">
          <polygon points="0,2 10,8 0,14" fill="#7c3e1d" stroke="#f0d9b5" strokeWidth="1" />
          <polygon points="20,2 10,8 20,14" fill="#7c3e1d" stroke="#f0d9b5" strokeWidth="1" />
          <circle cx="10" cy="8" r="2.2" fill="#e6b85c" />
        </g>
        {/* Twin Pink Lotus Buds */}
        <g transform="translate(50, 12)">
          <path d="M8 10 C4 4, 5 0, 8 2 C11 0, 12 4, 8 10 Z" fill="#f48fb1" />
          <path d="M8 10 C2 7, 1 4, 5 5 Z" fill="#f8bbd0" />
          <path d="M8 10 C14 7, 15 4, 11 5 Z" fill="#f8bbd0" />
        </g>
      </svg>
    </motion.div>
  );
}
