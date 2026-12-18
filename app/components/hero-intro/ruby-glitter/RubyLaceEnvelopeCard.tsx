"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { RubyGlitterConfig } from "./rubyGlitterData";

export default function RubyLaceEnvelopeCard({
  config,
}: {
  config: RubyGlitterConfig;
}) {
  const reduced = useReducedMotion();
  const [pulledOut, setPulledOut] = useState(true);
  const l = config.letter;

  return (
    <div
      className="rh-silk-bg relative flex h-full w-full flex-col items-center justify-end overflow-hidden px-[8%] pb-[14cqw] pt-[8cqw]"
      onClick={() => setPulledOut((p) => !p)}
      role="button"
      tabIndex={0}
      aria-label="Toggle wedding blessing letter inside bordeaux lace envelope"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setPulledOut((p) => !p);
        }
      }}
    >
      {/* Envelope + Letter Stack */}
      <div className="relative flex w-full max-w-[335px] flex-col items-center justify-end">
        {/* Back Scalloped Bordeaux Lace Envelope Flap */}
        <svg
          viewBox="0 0 340 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none relative z-10 -mb-[14%] w-[94%] drop-shadow-[0_-4px_12px_rgba(10,0,2,0.55)]"
        >
          <path
            d="M14 118 L14 68 C42 36, 114 8, 170 8 C226 8, 298 36, 326 68 L326 118 Z"
            fill="#2E050E"
            stroke="#7F2638"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
        </svg>

        {/* Cream Cotton Blessing Letter pinned by 3D Pearl */}
        <motion.article
          initial={reduced ? { y: -16 } : { y: 42, opacity: 0.7 }}
          animate={{ y: pulledOut ? -28 : 42, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.55, 0, 0.15, 1] }}
          className="rh-paper-surface relative z-20 mx-auto w-[74%] px-[5.5cqw] pb-[15cqw] pt-[6cqw] text-center text-[#3B0710] shadow-[0_18px_30px_-14px_rgba(10,0,2,0.75)] will-change-transform"
        >
          {/* Delicate Inner Hairline Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[2.2cqw] border border-[#8F1426]/18"
          />

          {/* Top-left 3D Pearl Pinhead & Thread Anchor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[2.6cqw] top-[2.6cqw] flex items-center"
          >
            <span className="block h-[5.2cqw] w-[6.6cqw] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFFFFF_0%,#F6EEE6_45%,#C7B5A5_100%)] shadow-[2px_4px_4px_rgba(40,0,8,0.38)]" />
            <span className="-ml-[0.8cqw] h-[1.2cqw] w-[1.2cqw] rounded-full bg-[#3b0710]/45" />
          </div>

          <h2 className="rh-font-script text-[10.4cqw] leading-[0.95] text-[#8F1426]">
            {l.salutation}
          </h2>

          <div className="mt-[2.8cqw] space-y-[1.8cqw]">
            <div>
              <p className="rh-font-serif italic text-[3.3cqw] leading-snug text-[#3B0710]/75">
                {l.brideLabel}
              </p>
              <p className="rh-font-serif text-[3.6cqw] font-semibold leading-snug text-[#3B0710]">
                {l.brideParents}
              </p>
            </div>
            <div>
              <p className="rh-font-serif italic text-[3.3cqw] leading-snug text-[#3B0710]/75">
                {l.groomLabel}
              </p>
              <p className="rh-font-serif text-[3.6cqw] font-semibold leading-snug text-[#3B0710]">
                {l.groomParents}
              </p>
            </div>
          </div>

          <p className="rh-font-serif mt-[3cqw] text-[3.75cqw] leading-[1.46] text-[#3B0710]">
            {l.body}
          </p>

          <p className="rh-font-script mt-[2.6cqw] text-[8.6cqw] leading-none text-[#8F1426]">
            {l.signature}
          </p>
        </motion.article>

        {/* Front Embroidered Scalloped Bordeaux Lace V-Pocket */}
        <svg
          viewBox="0 0 340 165"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none relative z-30 -mt-[19cqw] w-[94%] drop-shadow-[0_22px_28px_rgba(10,0,2,0.68)]"
        >
          <defs>
            <pattern id="rhLaceMesh" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="11" cy="11" r="7.5" stroke="#5E1523" strokeWidth="1" fill="none" strokeOpacity="0.65" />
              <circle cx="11" cy="11" r="2.2" fill="#4C0E1B" fillOpacity="0.7" />
              <path d="M0 11H22M11 0V22" stroke="#6E2030" strokeWidth="0.6" strokeOpacity="0.4" />
            </pattern>
            <linearGradient id="rhEnvBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#420815" />
              <stop offset="100%" stopColor="#26030A" />
            </linearGradient>
          </defs>

          {/* Left & Right Folded Envelope Wings */}
          <path d="M12 12 L170 96 L12 156 Z" fill="url(#rhEnvBody)" stroke="#752032" strokeWidth="1" />
          <path d="M328 12 L170 96 L328 156 Z" fill="url(#rhEnvBody)" stroke="#752032" strokeWidth="1" />
          {/* Bottom Triangular Overlap Flap */}
          <path
            d="M12 156 L170 68 L328 156 Q250 164 170 162 Q90 164 12 156 Z"
            fill="#340610"
            stroke="#8B2D40"
            strokeWidth="1.2"
          />

          {/* Fine Floral Lace Overlay across Front Pocket */}
          <path d="M12 12 L170 96 L328 12 L328 156 L12 156 Z" fill="url(#rhLaceMesh)" opacity="0.88" />

          {/* Scalloped Crocheted Eyelash Bottom Rim */}
          {Array.from({ length: 16 }, (_, idx) => (
            <circle
              key={idx}
              cx={22 + idx * 19.6}
              cy={156}
              r={9.5}
              fill="none"
              stroke="#9D5462"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
