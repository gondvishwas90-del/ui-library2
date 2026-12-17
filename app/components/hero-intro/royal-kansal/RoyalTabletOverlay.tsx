"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { RoyalKansalConfig } from "./royalKansalData";

interface RoyalTabletOverlayProps {
  mode: "invitation" | "rsvp";
  config: RoyalKansalConfig;
}

export default function RoyalTabletOverlay({
  mode,
  config,
}: RoyalTabletOverlayProps) {
  const reduced = useReducedMotion();

  const reveal = (delay: number) =>
    reduced
      ? undefined
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  if (mode === "rsvp") {
    return (
      <div
        className="pointer-events-none absolute inset-x-[23%] bottom-[31%] top-[31%] z-20 flex flex-col items-center justify-center px-[2cqw] text-center"
        aria-label="RSVP Details"
      >
        <motion.p
          {...reveal(0.25)}
          className="rk-font-script text-[9cqw] leading-none text-[#1c5f14]"
        >
          {config.rsvpHeading}
        </motion.p>
        <motion.h3
          {...reveal(0.55)}
          className="rk-font-serif mt-[2cqw] text-[7.6cqw] font-bold leading-[1.08] text-[#630f12]"
        >
          {config.rsvpFamily}
        </motion.h3>
        <motion.div
          {...reveal(0.85)}
          className="rk-font-serif mt-[2.4cqw] space-y-[0.7cqw] text-[3.45cqw] font-bold leading-[1.24] text-[#630f12]"
        >
          {config.rsvpContacts.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-x-[23.2%] bottom-[32.2%] top-[29.6%] z-20 flex flex-col items-center justify-center px-[1cqw] text-center"
      aria-label="Wedding Invitation"
    >
      {/* Miniature Ganesha Emblem SVG */}
      <motion.svg
        {...reveal(0.15)}
        viewBox="0 0 48 48"
        className="h-[5.4cqw] w-[5.4cqw] shrink-0 text-[#5e1415]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 14 C20 9 28 9 30 14" />
        <path d="M24 10 V7" />
        <path d="M16 18 C11 19 10 26 15 28" />
        <path d="M32 18 C37 19 38 26 33 28" />
        <path d="M21 20 C21 25 23 30 27 31 C30 31.5 31 35 28 36" />
        <circle cx="24" cy="24" r="10" strokeWidth="1.2" opacity="0.35" />
      </motion.svg>

      {/* Devanagari Shloka */}
      <motion.div
        {...reveal(0.3)}
        className="rk-font-devanagari mt-[0.4cqw] text-[1.9cqw] leading-[1.24] text-[#5c1c12]"
      >
        <p>{config.shlokaLine1}</p>
        <p>{config.shlokaLine2}</p>
      </motion.div>

      {/* Invitation Intro & Elders */}
      <motion.div
        {...reveal(0.55)}
        className="rk-font-serif mt-[1.1cqw] leading-[1.1] text-[#630f12]"
      >
        <p className="text-[3.1cqw] font-bold">{config.invitationLead}</p>
        <p className="text-[3.1cqw] font-bold">{config.blessingsOf}</p>
      </motion.div>

      <motion.div
        {...reveal(0.75)}
        className="rk-font-serif mt-[0.5cqw] leading-[1.1] text-[#1c5f14]"
      >
        <p className="text-[3.15cqw] font-bold">{config.eldersLine1}</p>
        <p className="text-[3.15cqw] font-bold">{config.eldersLine2}</p>
      </motion.div>

      <motion.div
        {...reveal(0.95)}
        className="rk-font-serif mt-[0.55cqw] leading-[1.12] text-[#630f12]"
      >
        <p className="text-[2.85cqw] font-bold">{config.requestLine1}</p>
        <p className="text-[2.85cqw] font-bold">{config.requestLine2}</p>
      </motion.div>

      {/* Groom Name & Parents */}
      <motion.h3
        {...reveal(1.2)}
        className="rk-font-script mt-[0.9cqw] text-[6.5cqw] leading-[1.0] text-[#630f12]"
      >
        {config.groomName}
      </motion.h3>
      <motion.div
        {...reveal(1.35)}
        className="rk-font-serif mt-[0.35cqw] leading-[1.1] text-[#1c5f14]"
      >
        <p className="text-[2.75cqw] font-bold">{config.groomParentsLine1}</p>
        <p className="text-[2.75cqw] font-bold">{config.groomParentsLine2}</p>
      </motion.div>

      {/* Connector */}
      <motion.p
        {...reveal(1.5)}
        className="rk-font-script my-[0.45cqw] text-[4cqw] leading-none text-[#630f12]"
      >
        {config.wedsWord}
      </motion.p>

      {/* Bride Name & Parents */}
      <motion.h3
        {...reveal(1.65)}
        className="rk-font-script text-[6.5cqw] leading-[1.0] text-[#630f12]"
      >
        {config.brideName}
      </motion.h3>
      <motion.div
        {...reveal(1.85)}
        className="rk-font-serif mt-[0.35cqw] leading-[1.1] text-[#1c5f14]"
      >
        <p className="text-[2.75cqw] font-bold">{config.brideParentsLine1}</p>
        <p className="text-[2.75cqw] font-bold">{config.brideParentsLine2}</p>
      </motion.div>
    </div>
  );
}
