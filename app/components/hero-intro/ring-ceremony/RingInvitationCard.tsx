"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { RingInvitationCopy } from "./ringCeremonyData";

interface RingInvitationCardProps {
  invitation: RingInvitationCopy;
}

export default function RingInvitationCard({
  invitation,
}: RingInvitationCardProps) {
  const reduced = useReducedMotion();

  const reveal = (delay: number) =>
    reduced
      ? undefined
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div
      className="pointer-events-none absolute inset-x-[15%] bottom-[13%] top-[21.5%] z-20 flex flex-col items-center justify-center px-[2cqw] text-center"
      aria-label={`${invitation.groomName} & ${invitation.brideName} invitation details`}
    >
      {/* Opening Verse */}
      <motion.p
        {...reveal(0.25)}
        className="rc-font-serif whitespace-pre-line text-[4.1cqw] font-medium leading-[1.32] text-[#4b432a]"
      >
        {invitation.prelude}
      </motion.p>

      {/* Couple Names */}
      <motion.h3
        {...reveal(0.6)}
        className="rc-font-script mt-[3.4cqw] flex items-center justify-center gap-[2.2cqw] text-[10.4cqw] leading-none text-[#1f4219] drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]"
      >
        <span>{invitation.groomName}</span>
        <span className="text-[8.6cqw] text-[#6d5b28]">&amp;</span>
        <span>{invitation.brideName}</span>
      </motion.h3>

      {/* Presence Line */}
      <motion.p
        {...reveal(0.95)}
        className="rc-font-serif mt-[3.2cqw] whitespace-pre-line text-[4.1cqw] font-medium leading-[1.32] text-[#4b432a]"
      >
        {invitation.joinText}
      </motion.p>

      {/* Date & Time */}
      <motion.div {...reveal(1.25)} className="mt-[4cqw]">
        <p className="rc-font-script text-[7.8cqw] leading-[1.08] text-[#4f441f]">
          {invitation.date}
        </p>
        <p className="rc-font-script mt-[1.2cqw] text-[6cqw] leading-[1.12] text-[#594b24]">
          {invitation.time}
        </p>
      </motion.div>

      {/* Venue */}
      <motion.div {...reveal(1.55)} className="mt-[3.8cqw]">
        <p className="rc-font-script text-[6.8cqw] leading-[1.08] text-[#1f4219]">
          {invitation.venueLabel}
        </p>
        <div className="rc-font-serif mt-[1.2cqw] space-y-[0.25cqw] text-[4.2cqw] font-medium leading-[1.28] text-[#4b432a]">
          {invitation.venueLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
