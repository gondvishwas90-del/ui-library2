"use client";

import React from "react";
import { motion } from "framer-motion";
import type { PichwaiPalaceConfig, PichwaiSceneKind } from "./pichwaiPalaceData";

interface PichwaiTextOverlayProps {
  kind: PichwaiSceneKind;
  config: PichwaiPalaceConfig;
}

export default function PichwaiTextOverlay({
  kind,
  config,
}: PichwaiTextOverlayProps) {
  if (kind === "swans-pond") {
    return null;
  }

  if (kind === "couple-intro") {
    const c = config.couple;
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-[13%] top-[24%] z-20 flex flex-col items-center text-center"
      >
        <p className="pw-font-caps text-[2.45cqw] font-medium leading-[1.45] tracking-[0.09em] text-[#3F5B39]">
          {c.leadLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < c.leadLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>

        <h2 className="pw-font-script mt-[2.6cqw] text-[12cqw] leading-[1.02] text-[#325300]">
          {c.groomName}
        </h2>
        <p className="pw-font-caps mt-[0.4cqw] text-[2.55cqw] font-medium tracking-[0.11em] text-[#3F5B39]">
          {c.groomParents}
        </p>

        <span className="pw-font-serif italic my-[1.2cqw] text-[5.2cqw] leading-none text-[#3F5B39]">
          &amp;
        </span>

        <h2 className="pw-font-script text-[12cqw] leading-[1.02] text-[#325300]">
          {c.brideName}
        </h2>
        <p className="pw-font-caps mt-[0.4cqw] text-[2.55cqw] font-medium tracking-[0.11em] text-[#3F5B39]">
          {c.brideParents}
        </p>
      </motion.div>
    );
  }

  if (kind === "sangeet") {
    const s = config.sangeet;
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-[12%] top-[21.5%] z-20 flex flex-col items-center text-center"
      >
        <h2 className="pw-font-script text-[13cqw] leading-[1.02] text-[#FFFFC1] drop-shadow-[0_2px_10px_rgba(12,24,28,0.6)]">
          {s.title}
        </h2>

        <p className="pw-font-caps mt-[1.4cqw] text-[5.4cqw] font-medium tracking-[0.12em] text-[#F2F2AA]">
          {s.date}
        </p>

        <p className="pw-font-caps mt-[0.8cqw] text-[2.9cqw] font-medium tracking-[0.12em] text-[#FFFFC1]">
          {s.time}
        </p>

        <p className="pw-font-caps mt-[1.8cqw] text-[2.65cqw] font-medium tracking-[0.1em] text-[#F2F2AA]">
          {s.dressCode}
        </p>

        <p className="pw-font-caps mt-[2.4cqw] text-[2.6cqw] leading-[1.42] tracking-[0.09em] text-[#FFFFC1]">
          {s.venueLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < s.venueLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </motion.div>
    );
  }

  if (kind === "haldi") {
    const h = config.haldi;
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-[13%] top-[21%] z-20 flex flex-col items-center text-center"
      >
        <h2 className="pw-font-script text-[13.5cqw] leading-[1.02] text-[#325300]">
          {h.title}
        </h2>

        <p className="pw-font-caps mt-[1.4cqw] text-[5.4cqw] font-medium tracking-[0.12em] text-[#3F5B39]">
          {h.date}
        </p>

        <p className="pw-font-caps mt-[0.7cqw] text-[2.9cqw] font-medium tracking-[0.12em] text-[#3F5B39]">
          {h.time}
        </p>

        <p className="pw-font-caps mt-[1.8cqw] text-[2.65cqw] font-medium tracking-[0.1em] text-[#3F5B39]">
          {h.dressCode}
        </p>

        <p className="pw-font-caps mt-[2.2cqw] text-[2.6cqw] leading-[1.42] tracking-[0.09em] text-[#3F5B39]">
          {h.venueLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < h.venueLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </motion.div>
    );
  }

  if (kind === "wedding-baraat") {
    const w = config.wedding;
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-[11%] top-[18.8%] z-20 flex flex-col items-center text-center"
      >
        <h2 className="pw-font-script text-[11.2cqw] leading-[1.04] text-[#325300]">
          {w.title}
        </h2>

        <p className="pw-font-caps mt-[1cqw] text-[5.2cqw] font-medium tracking-[0.12em] text-[#3F5B39]">
          {w.date}
        </p>

        <p className="pw-font-caps mt-[0.6cqw] text-[2.8cqw] font-medium tracking-[0.12em] text-[#3F5B39]">
          {w.time}
        </p>

        <p className="pw-font-caps mt-[1.4cqw] text-[2.55cqw] font-medium tracking-[0.1em] text-[#3F5B39]">
          {w.dressCode}
        </p>

        <p className="pw-font-caps mt-[1.8cqw] text-[2.45cqw] leading-[1.38] tracking-[0.09em] text-[#3F5B39]">
          {w.venueLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < w.venueLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </motion.div>
    );
  }

  if (kind === "reception") {
    const r = config.reception;
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-[11%] top-[26.5%] z-20 flex flex-col items-center text-center"
      >
        <h2 className="pw-font-script text-[12.5cqw] leading-[1.04] text-[#325300]">
          {r.title}
        </h2>

        <p className="pw-font-caps mt-[1cqw] text-[5.2cqw] font-medium tracking-[0.12em] text-[#3F5B39]">
          {r.date}
        </p>

        <p className="pw-font-caps mt-[0.7cqw] text-[2.8cqw] font-medium tracking-[0.12em] text-[#3F5B39]">
          {r.time}
        </p>

        <p className="pw-font-caps mt-[2cqw] text-[2.45cqw] leading-[1.4] tracking-[0.08em] text-[#3F5B39]">
          {r.venueLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < r.venueLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </motion.div>
    );
  }

  if (kind === "rsvp") {
    const v = config.rsvp;
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-[14%] top-[29.5%] z-20 flex flex-col items-center text-center"
      >
        <h2 className="pw-font-caps text-[4.8cqw] font-medium tracking-[0.12em] text-[#3F5B39]">
          {v.heading}
        </h2>
        <p className="pw-font-caps mt-[1.4cqw] text-[3.4cqw] font-medium tracking-[0.14em] text-[#3F5B39]">
          {v.host}
        </p>
        <p className="pw-font-caps mt-[0.6cqw] text-[3.4cqw] font-medium tracking-[0.14em] text-[#3F5B39]">
          {v.city}
        </p>
        <p className="pw-font-caps mt-[0.8cqw] text-[3.4cqw] font-medium tracking-[0.12em] text-[#3F5B39] tabular-nums">
          {v.phone}
        </p>
      </motion.div>
    );
  }

  return null;
}
