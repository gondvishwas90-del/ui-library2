"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ShivaTempleConfig } from "./shivaTempleData";
import ShivaMonogram from "./ShivaMonogram";

interface ShivaBlessingsOverlayProps {
  kind: "beach-abhishekam" | "sunlit-rings" | "ganesha-family" | "mandap-exchange" | "closing-shivling";
  config: ShivaTempleConfig;
}

export default function ShivaBlessingsOverlay({
  kind,
  config,
}: ShivaBlessingsOverlayProps) {
  const reduced = useReducedMotion();

  const reveal = (delay: number) =>
    reduced
      ? undefined
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  if (kind === "beach-abhishekam") {
    return (
      <div className="pointer-events-none absolute inset-x-[8%] top-[5%] z-20 flex flex-col items-center text-center">
        <ShivaMonogram leftChar={config.monogramLeft} rightChar={config.monogramRight} />
        <motion.p
          {...reveal(0.35)}
          className="st-font-display mt-[2.6cqw] text-[4.4cqw] font-bold leading-[1.22] tracking-[0.04em] text-[#0d3556]"
        >
          {config.beachLines.line1}
        </motion.p>
        <motion.p
          {...reveal(0.5)}
          className="st-font-serif text-[4.1cqw] font-semibold tracking-[0.08em] text-[#113d61]"
        >
          {config.beachLines.line2}
        </motion.p>
        <motion.p
          {...reveal(0.65)}
          className="st-font-serif mt-[1.8cqw] text-[3.4cqw] font-medium tracking-[0.14em] text-[#113d61]"
        >
          {config.beachLines.onWord}
        </motion.p>
        <motion.p
          {...reveal(0.8)}
          className="st-font-display mt-[1cqw] text-[4.4cqw] font-bold tracking-[0.04em] text-[#0d3556]"
        >
          {config.beachLines.date}
        </motion.p>
        <motion.p
          {...reveal(0.95)}
          className="st-font-serif mt-[1.4cqw] text-[3.4cqw] font-medium tracking-[0.14em] text-[#113d61]"
        >
          {config.beachLines.atWord}
        </motion.p>
        <motion.p
          {...reveal(1.1)}
          className="st-font-display mt-[1cqw] text-[4.4cqw] font-bold tracking-[0.04em] text-[#0d3556]"
        >
          {config.beachLines.venue}
        </motion.p>
      </div>
    );
  }

  if (kind === "sunlit-rings") {
    return (
      <>
        <div className="pointer-events-none absolute inset-x-[10%] top-[6.8%] z-20 flex flex-col items-center text-center text-white drop-shadow-[0_2px_10px_rgba(30,45,70,0.45)]">
          <motion.p
            {...reveal(0.25)}
            className="st-font-display text-[5.4cqw] font-bold leading-[1.2] tracking-[0.04em]"
          >
            {config.blessLines.line1}
          </motion.p>
          <motion.p
            {...reveal(0.45)}
            className="st-font-display text-[4.8cqw] font-semibold tracking-[0.1em]"
          >
            {config.blessLines.byWord}
          </motion.p>
          <motion.p
            {...reveal(0.65)}
            className="st-font-display text-[5.4cqw] font-bold leading-[1.2] tracking-[0.04em]"
          >
            {config.blessLines.line2}
          </motion.p>
        </div>

        {/* Sparkling sun-flare starburst right at the raised engagement rings */}
        <div
          aria-hidden="true"
          className="st-flare pointer-events-none absolute left-[52.8%] top-[36.5%] z-20 h-[12cqw] w-[12cqw] -translate-x-1/2 -translate-y-1/2"
        >
          <svg viewBox="0 0 64 64" className="h-full w-full">
            <defs>
              <radialGradient id="st-sun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="35%" stopColor="#fff3c4" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#fff3c4" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="32" cy="32" r="24" fill="url(#st-sun)" />
            <path
              d="M32 4 L34.6 29.4 L60 32 L34.6 34.6 L32 60 L29.4 34.6 L4 32 L29.4 29.4 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </>
    );
  }

  if (kind === "ganesha-family") {
    const f = config.familyCard;
    return (
      <div className="pointer-events-none absolute inset-x-[13.5%] bottom-[8.5%] top-[6.8%] z-20 flex flex-col items-center justify-center text-center text-[#0e4260]">
        {/* Red Calligraphy Ganesha SVG */}
        <motion.svg
          {...reveal(0.15)}
          viewBox="0 0 48 48"
          className="h-[8.5cqw] w-[8.5cqw] shrink-0 text-[#9e1b24]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 14 C20 8 28 8 30 14" />
          <path d="M24 9 V6" />
          <path d="M15 18 C10 20 10 28 16 30" />
          <path d="M33 18 C38 20 38 28 32 30" />
          <path d="M21 21 C21 27 24 31 28 32 C31 32.5 31 37 26 38" />
          <circle cx="24" cy="24" r="14" strokeWidth="1.2" opacity="0.28" />
        </motion.svg>

        <motion.div
          {...reveal(0.3)}
          className="st-font-serif mt-[1.2cqw] space-y-[0.2cqw] text-[2.45cqw] font-bold leading-[1.2] tracking-[0.04em] text-[#0c3a57]"
        >
          {f.invocations.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </motion.div>

        <motion.p
          {...reveal(0.45)}
          className="st-font-serif mt-[2.6cqw] text-[3.3cqw] font-medium tracking-[0.05em]"
        >
          {f.blessingLead}
        </motion.p>
        <motion.p
          {...reveal(0.6)}
          className="st-font-display mt-[1.2cqw] whitespace-pre-line text-[3.5cqw] font-bold leading-[1.2]"
        >
          {f.blessingsBy}
        </motion.p>

        <motion.p
          {...reveal(0.75)}
          className="st-font-serif mt-[2.2cqw] text-[3.1cqw] font-medium tracking-[0.05em]"
        >
          {f.joyLead}
        </motion.p>
        <motion.p
          {...reveal(0.9)}
          className="st-font-display mt-[1cqw] whitespace-pre-line text-[3.5cqw] font-bold leading-[1.2]"
        >
          {f.hosts}
        </motion.p>

        <motion.p
          {...reveal(1.05)}
          className="st-font-serif mt-[2.4cqw] whitespace-pre-line text-[2.7cqw] font-semibold leading-[1.25] tracking-[0.04em]"
        >
          {f.inviteLine}
        </motion.p>

        <motion.h3
          {...reveal(1.25)}
          className="st-font-display mt-[2.2cqw] text-[8cqw] font-bold leading-none tracking-[0.08em] text-[#0c3b5b]"
        >
          {f.groomName}
        </motion.h3>
        <motion.p
          {...reveal(1.4)}
          className="st-font-serif my-[1cqw] text-[3cqw] font-bold tracking-[0.12em]"
        >
          {f.connector}
        </motion.p>
        <motion.h3
          {...reveal(1.55)}
          className="st-font-display text-[8cqw] font-bold leading-none tracking-[0.08em] text-[#0c3b5b]"
        >
          {f.brideName}
        </motion.h3>

        <motion.p
          {...reveal(1.7)}
          className="st-font-display mt-[2cqw] whitespace-pre-line text-[3cqw] font-bold leading-[1.24]"
        >
          {f.brideParents}
        </motion.p>
      </div>
    );
  }

  if (kind === "mandap-exchange") {
    return (
      <div
        className="pointer-events-none absolute inset-x-[17%] bottom-[77.8%] top-[8.4%] z-20 flex flex-col items-center justify-center px-[2cqw] text-center"
        aria-label="Mandap Engagement Schedule"
      >
        <motion.h3
          {...reveal(0.2)}
          className="st-font-script text-[6.8cqw] leading-none text-[#5c3d15]"
        >
          {config.mandapCard.title}
        </motion.h3>
        <motion.p
          {...reveal(0.45)}
          className="st-font-serif mt-[1cqw] text-[3.55cqw] font-bold text-[#4a3110]"
        >
          {config.mandapCard.dateTime}
        </motion.p>
        <motion.p
          {...reveal(0.7)}
          className="st-font-serif mt-[0.5cqw] text-[3.45cqw] font-bold text-[#4a3110]"
        >
          {config.mandapCard.venue}
        </motion.p>
      </div>
    );
  }

  // closing-shivling
  return (
    <div className="pointer-events-none absolute inset-x-[12%] bottom-[11.5%] top-[15%] z-20 flex flex-col items-center justify-between text-center text-[#0e4260]">
      <div>
        <motion.p
          {...reveal(0.2)}
          className="st-font-serif whitespace-pre-line text-[4.3cqw] font-semibold leading-[1.32] tracking-[0.04em]"
        >
          {config.closingCard.requestText}
        </motion.p>
        <motion.p
          {...reveal(0.5)}
          className="st-font-serif mt-[3.6cqw] text-[3.8cqw] font-medium tracking-[0.08em]"
        >
          {config.closingCard.regards}
        </motion.p>
        <motion.div
          {...reveal(0.75)}
          className="st-font-display mt-[2cqw] space-y-[1cqw] text-[5cqw] font-bold tracking-[0.05em] text-[#0c3b5b]"
        >
          {config.closingCard.families.map((fam) => (
            <p key={fam}>{fam}</p>
          ))}
        </motion.div>
      </div>

      {/* Crisp Vector Blue Shivling */}
      <motion.svg
        {...reveal(0.95)}
        viewBox="0 0 120 110"
        className="h-[24cqw] w-[28cqw] drop-shadow-[0_6px_14px_rgba(12,59,91,0.22)]"
        aria-hidden="true"
      >
        {/* Three Bel Leaves on Crown */}
        <path d="M58 24 C50 14, 52 4, 59 8 C64 3, 66 14, 58 24 Z" fill="#4f7c2b" />
        <path d="M56 25 C44 21, 44 13, 52 17 Z" fill="#5e9134" />
        <path d="M62 25 C74 21, 74 13, 66 17 Z" fill="#5e9134" />
        {/* Shivling Dome */}
        <path
          d="M42 78 V40 C42 25, 78 25, 78 40 V78 Z"
          fill="#0a4a78"
          stroke="#062c49"
          strokeWidth="2"
        />
        <rect x="47" y="34" width="6" height="40" rx="3" fill="#2172ad" opacity="0.55" />
        {/* White Tripundra & Red Tilak */}
        <line x1="48" y1="49" x2="72" y2="49" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="48" y1="56" x2="72" y2="56" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="60" cy="52.5" r="4" fill="#d92b2b" />
        {/* Jaladhari Base */}
        <ellipse cx="60" cy="83" rx="36" ry="9" fill="#0d5b8e" stroke="#062c49" strokeWidth="2" />
        <rect x="24" y="83" width="72" height="14" rx="4" fill="#083d63" stroke="#062c49" strokeWidth="2" />
        {/* Two Sacred White-Gold Blossoms at Base */}
        <circle cx="34" cy="94" r="7" fill="#fff2cc" />
        <circle cx="34" cy="94" r="2.2" fill="#e67e22" />
        <circle cx="86" cy="94" r="7" fill="#fff2cc" />
        <circle cx="86" cy="94" r="2.2" fill="#e67e22" />
      </motion.svg>
    </div>
  );
}
