"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { RoyalKansalConfig } from "./royalKansalData";

interface GodTikkaOverlayProps {
  config: RoyalKansalConfig;
}

export default function GodTikkaOverlay({ config }: GodTikkaOverlayProps) {
  const reduced = useReducedMotion();

  const reveal = (delay: number) =>
    reduced
      ? undefined
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div
      className="pointer-events-none absolute inset-x-[17%] bottom-[71%] top-[4.5%] z-20 flex flex-col items-center justify-center px-[2cqw] text-center"
      aria-label="God Tikka Ceremony Details"
    >
      <motion.h3
        {...reveal(0.2)}
        className="rk-font-script text-[6.7cqw] leading-[1.08] text-[#4e340f]"
      >
        {config.tikkaTitle}
      </motion.h3>

      <motion.div
        {...reveal(0.5)}
        className="rk-font-serif mt-[1.2cqw] text-[4cqw] font-bold leading-[1.18] text-[#3b260b]"
      >
        <p>{config.tikkaDate}</p>
        <p>{config.tikkaTime}</p>
      </motion.div>

      <motion.div
        {...reveal(0.8)}
        className="rk-font-serif mt-[1.6cqw] text-[3.8cqw] font-bold leading-[1.16] text-[#3b260b]"
      >
        <p>{config.tikkaVenueLine1}</p>
        <p>{config.tikkaVenueLine2}</p>
      </motion.div>
    </div>
  );
}
