"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PeacockDoorsOverlayProps {
  imageSrc: string;
  isOpen: boolean;
  onToggleOpen: () => void;
}

export default function PeacockDoorsOverlay({
  imageSrc,
  isOpen,
  onToggleOpen,
}: PeacockDoorsOverlayProps) {
  const reduced = useReducedMotion();

  return (
    <div
      className="relative h-full w-full cursor-pointer overflow-hidden bg-[#102c2a]"
      onClick={onToggleOpen}
      role="button"
      tabIndex={0}
      aria-label={isOpen ? "Peacock doors opening into celebration" : "Open royal peacock doors"}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggleOpen();
        }
      }}
    >
      {/* Golden Warm Light Shaft Behind Parting Doors */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,#FFFDF4_0%,#FBE3A3_38%,#D49B43_76%,#6B4817_100%)]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isOpen ? 1 : 0.12, scale: isOpen ? 1.08 : 0.92 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[52%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,252,238,0.98)_0%,rgba(248,214,132,0.58)_55%,transparent_100%)] blur-lg"
      />

      {/* Left Door Leaf (Exact 50% left half slice) */}
      <motion.div
        animate={{ x: isOpen ? "-82%" : "0%" }}
        transition={
          reduced
            ? { duration: 0.25 }
            : { duration: 2.1, ease: [0.22, 0.85, 0.3, 1] }
        }
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ clipPath: "inset(0 50% 0 0)" }}
      >
        <img
          src={imageSrc}
          alt="Royal Peacock Feather Left Door"
          className="h-full w-full object-cover select-none"
          draggable={false}
        />
        <div className="absolute inset-y-0 right-1/2 w-[3px] translate-x-[1.5px] bg-gradient-to-b from-[#A87F32] via-[#F7DA84] to-[#8C6726] shadow-[0_0_12px_rgba(247,218,132,0.6)]" />
      </motion.div>

      {/* Right Door Leaf (Exact 50% right half slice) */}
      <motion.div
        animate={{ x: isOpen ? "82%" : "0%" }}
        transition={
          reduced
            ? { duration: 0.25 }
            : { duration: 2.1, ease: [0.22, 0.85, 0.3, 1] }
        }
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ clipPath: "inset(0 0 0 50%)" }}
      >
        <img
          src={imageSrc}
          alt="Royal Peacock Feather Right Door"
          className="h-full w-full object-cover select-none"
          draggable={false}
        />
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-[1.5px] bg-gradient-to-b from-[#A87F32] via-[#F7DA84] to-[#8C6726] shadow-[0_0_12px_rgba(247,218,132,0.6)]" />
      </motion.div>

      {/* Sweeping Golden Sparkle Arc around Right Medallion Edge while Closed */}
      {!isOpen && !reduced && (
        <svg
          viewBox="0 0 180 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 w-[44cqw] -translate-x-1/2 -translate-y-1/2"
        >
          <path
            d="M90 30 A80 80 0 0 1 90 190"
            stroke="#FFF2B8"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="pr-sparkle-arc drop-shadow-[0_0_10px_rgba(255,240,175,0.95)]"
          />
        </svg>
      )}
    </div>
  );
}
