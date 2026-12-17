"use client";

import React from "react";
import { motion } from "framer-motion";
import type { PeacockRoyalConfig, PeacockSceneKind } from "./peacockRoyalData";
import {
  BaraatRouteSvg,
  CalendarOutlineIcon,
  ClockOutlineIcon,
  FlourishSprig,
  GoldFloralDivider,
  HeartDivider,
  MaroonScallopedRibbonSvg,
  MughalWeddingArchSvg,
  SmallBlossomIcon,
} from "./PeacockOrnamentSvg";

interface PeacockSceneOverlayProps {
  kind: PeacockSceneKind;
  config: PeacockRoyalConfig;
}

export default function PeacockSceneOverlay({
  kind,
  config,
}: PeacockSceneOverlayProps) {
  if (kind === "couple-card") {
    const c = config.coupleCard;
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25 }}
        className="pointer-events-none absolute inset-0 z-20"
      >
        {/* Main Typographic Body inside Scalloped Peacock Parchment */}
        <div className="absolute inset-x-[20%] top-[24.8%] bottom-[27%] flex flex-col items-center justify-center text-center">
          <p className="pr-font-serif text-[3.5cqw] font-medium leading-[1.22] text-[#5A1A1B]">
            {c.blessingsLine1}
            <br />
            {c.blessingsLine2}
          </p>

          <GoldFloralDivider className="my-[1.4cqw] w-[42%]" color="#C89B45" />

          <h2 className="pr-font-script text-[11.2cqw] leading-[1.06] text-[#1A1715]">
            {c.groomName}
          </h2>

          <GoldFloralDivider className="my-[1cqw] w-[42%]" color="#C89B45" />

          <p className="pr-font-serif text-[2.95cqw] leading-[1.3] text-[#2B2118]">
            <span className="font-bold text-[#6E181B]">{c.groomRelation}</span>{" "}
            {c.groomParentsLine1}
            <br />
            {c.groomParentsLine2}
          </p>

          <GoldFloralDivider className="my-[1.5cqw] w-[42%]" color="#C89B45" />

          <h2 className="pr-font-script text-[11.2cqw] leading-[1.06] text-[#1A1715]">
            {c.brideName}
          </h2>

          <GoldFloralDivider className="my-[1cqw] w-[42%]" color="#C89B45" />

          <p className="pr-font-serif text-[2.95cqw] leading-[1.3] text-[#2B2118]">
            <span className="font-bold text-[#6E181B]">{c.brideRelation}</span>{" "}
            {c.brideParentsLine1}
            <br />
            {c.brideParentsLine2}
          </p>
        </div>

        {/* Bottom Scalloped Maroon Wedding Date Ribbon */}
        <div className="absolute inset-x-[19%] top-[72.2%] h-[12.2%] flex items-center justify-center">
          <div className="relative h-full w-full">
            <MaroonScallopedRibbonSvg className="h-full w-full drop-shadow-[0_6px_14px_rgba(68,14,18,0.35)]" />
            <SmallBlossomIcon className="absolute left-[4.5%] top-[28%] h-[3.8cqw] w-[3.8cqw]" />
            <SmallBlossomIcon className="absolute right-[4.5%] top-[28%] h-[3.8cqw] w-[3.8cqw]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-[8%] text-center">
              <CalendarOutlineIcon className="mb-[0.4cqw] h-[3.5cqw] w-[3.5cqw]" color="#F3D8A0" />
              <span className="pr-font-caps text-[2.25cqw] font-medium tracking-[0.2em] text-[#EED5A5]">
                {c.dateLabel}
              </span>
              <span className="pr-font-serif text-[4.5cqw] font-semibold leading-tight text-[#FFF8EA]">
                {c.weddingDate}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  if (kind === "haldi") {
    const h = config.haldi;
    return (
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-[16%] top-[6.5%] z-20 flex h-[29.5%] flex-col items-center justify-center text-center"
      >
        <div className="flex items-center justify-center gap-[1.8cqw]">
          <FlourishSprig className="h-[5.5cqw] w-[5.5cqw]" color="#C7932E" />
          <h2 className="pr-font-script pr-haldi-gold pr-px text-[14.5cqw] leading-none drop-shadow-[0_1px_1px_rgba(94,68,26,0.18)]">
            {h.title}
          </h2>
          <FlourishSprig className="h-[5.5cqw] w-[5.5cqw]" color="#C7932E" flip />
        </div>

        <p className="pr-font-caps -mt-[0.8cqw] text-[3.3cqw] font-medium tracking-[0.26em] text-[#5E441A]">
          {h.subtitle}
        </p>

        <GoldFloralDivider className="my-[1cqw] w-[62%]" color="#C99A3E" />

        <p className="pr-font-serif text-[3.9cqw] font-semibold text-[#3C2812]">
          {h.date}
        </p>
        <p className="pr-font-serif italic text-[3.9cqw] font-medium text-[#4D3518]">
          {h.venue}
        </p>
      </motion.div>
    );
  }

  if (kind === "mehndi") {
    const m = config.mehndi;
    return (
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-[16%] top-[7.5%] z-20 flex h-[21.5%] flex-col items-center justify-center text-center"
      >
        <h2 className="pr-font-script text-[10.8cqw] leading-[1.08] text-[#1D3A2D]">
          {m.title}
        </h2>

        <HeartDivider className="my-[1.1cqw] w-[60%]" color="#B58E43" />

        <p className="pr-font-serif text-[3.8cqw] font-semibold text-[#233029]">
          {m.date}
        </p>
        <p className="pr-font-serif italic text-[3.7cqw] font-medium text-[#2B3830]">
          {m.venue}
        </p>
      </motion.div>
    );
  }

  if (kind === "wedding-arch") {
    const w = config.wedding;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.15 }}
        className="pointer-events-none absolute inset-x-[8%] top-[5%] bottom-[6.5%] z-20"
      >
        <MughalWeddingArchSvg className="h-full w-full drop-shadow-[0_12px_30px_rgba(74,40,14,0.22)]" />

        <div className="absolute inset-x-[13%] top-[16.5%] bottom-[9.5%] flex flex-col items-center justify-center text-center">
          <h2 className="pr-font-script pr-wedding-gold text-[14cqw] leading-[1.02]">
            {w.title}
          </h2>

          <GoldFloralDivider className="my-[0.6cqw] w-[55%]" color="#B9852E" />

          <p className="pr-font-caps text-[2.45cqw] font-semibold tracking-[0.16em] text-[#4B2718]">
            {w.togetherLead}
          </p>

          <h3 className="pr-font-script mt-[1.5cqw] text-[9.5cqw] leading-[1.04] text-[#5B1517]">
            {w.groomName}
          </h3>

          <div className="flex items-center justify-center gap-[1.8cqw]">
            <span className="h-[1px] w-[10cqw] bg-[#C8933A]/75" />
            <span className="pr-font-script text-[6.5cqw] leading-none text-[#B27E2E]">
              &amp;
            </span>
            <span className="h-[1px] w-[10cqw] bg-[#C8933A]/75" />
          </div>

          <h3 className="pr-font-script text-[9.5cqw] leading-[1.04] text-[#5B1517]">
            {w.brideName}
          </h3>

          <GoldFloralDivider className="my-[1cqw] w-[50%]" color="#B9852E" />

          <p className="pr-font-serif italic text-[3.1cqw] leading-[1.24] text-[#3D2118]">
            {w.inviteVerse.map((line, i) => (
              <React.Fragment key={i}>
                {line}
                {i < w.inviteVerse.length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>

          <GoldFloralDivider className="my-[1.1cqw] w-[50%]" color="#B9852E" />

          <div className="flex items-center justify-center gap-[1.6cqw] text-[#5B1517]">
            <CalendarOutlineIcon className="h-[4.2cqw] w-[4.2cqw]" color="#5B1517" />
            <span className="pr-font-serif text-[4.6cqw] font-bold">
              {w.date}
            </span>
          </div>

          <div className="mt-[0.5cqw] flex items-center justify-center gap-[1.3cqw] text-[#5B1517]">
            <ClockOutlineIcon className="h-[3.6cqw] w-[3.6cqw]" color="#5B1517" />
            <span className="pr-font-serif text-[3.8cqw] font-semibold">
              {w.time}
            </span>
          </div>

          <GoldFloralDivider className="my-[1.1cqw] w-[50%]" color="#B9852E" />

          <div className="flex items-center justify-center gap-[1.6cqw]">
            <FlourishSprig className="h-[3.8cqw] w-[3.8cqw]" color="#B9852E" />
            <span className="pr-font-script text-[7.8cqw] leading-none text-[#5B1517]">
              {w.venueLabel}
            </span>
            <FlourishSprig className="h-[3.8cqw] w-[3.8cqw]" color="#B9852E" flip />
          </div>

          <p className="pr-font-serif mt-[0.3cqw] text-[5.5cqw] font-bold leading-tight text-[#5B1517]">
            {w.venueName}
          </p>
          <p className="pr-font-serif mt-[0.4cqw] text-[2.95cqw] leading-[1.26] text-[#422117]">
            {w.venueAddressLine1}
            <br />
            {w.venueAddressLine2}
          </p>
        </div>
      </motion.div>
    );
  }

  if (kind === "reception") {
    const r = config.reception;
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="pointer-events-none absolute inset-x-[30%] top-[57.6%] h-[16%] z-20 flex flex-col items-center justify-center text-center"
      >
        <h2 className="pr-font-script pr-gold-foil text-[8.8cqw] leading-[1.02] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
          {r.title}
        </h2>

        <GoldFloralDivider className="my-[0.5cqw] w-[62%]" color="#E8C675" />

        <p className="pr-font-serif text-[3.2cqw] font-semibold tracking-wide text-[#FFF8EC]">
          {r.date}
        </p>
        <p className="pr-font-serif text-[2.95cqw] font-medium text-[#FFF8EC]">
          {r.venueName}
        </p>
        <p className="pr-font-serif mt-[0.2cqw] text-[2.15cqw] leading-[1.24] text-[#F3EAD8]">
          {r.addressLine1}
          <br />
          {r.addressLine2}
        </p>
      </motion.div>
    );
  }

  if (kind === "baraat") {
    const b = config.baraat;
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="pointer-events-none absolute inset-0 z-20"
      >
        {/* Top Arch Typography */}
        <div className="absolute inset-x-[18%] top-[19.8%] flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-[1.5cqw]">
            <FlourishSprig className="h-[3.8cqw] w-[3.8cqw]" color="#C89B45" />
            <span className="pr-font-serif text-[4cqw] font-bold text-[#5D1418]">
              {b.prefix}
            </span>
            <FlourishSprig className="h-[3.8cqw] w-[3.8cqw]" color="#C89B45" flip />
          </div>

          <h2 className="pr-font-script text-[10.8cqw] leading-[1.04] text-[#5D1418]">
            {b.title}
          </h2>

          <GoldFloralDivider className="my-[0.8cqw] w-[54%]" color="#C89B45" />

          <p className="pr-font-serif text-[3.1cqw] font-medium leading-[1.22] text-[#5D1418]">
            {b.blessingsLine1}
            <br />
            {b.blessingsLine2}
          </p>
        </div>

        {/* Route Labels & Dashed Bus Trail below Mini Buildings */}
        <div className="absolute inset-x-[18%] top-[69%] flex items-center justify-between gap-[1.5cqw]">
          <span className="rounded-full border border-[#DFB565] bg-[#641419] px-[2.2cqw] py-[0.55cqw] pr-font-serif text-[2.4cqw] font-semibold text-[#FFF8EA] shadow-sm">
            {b.originLabel}
          </span>
          <BaraatRouteSvg className="h-[7.2cqw] flex-1" />
          <span className="rounded-full border border-[#DFB565] bg-[#641419] px-[2.2cqw] py-[0.55cqw] pr-font-serif text-[2.4cqw] font-semibold text-[#FFF8EA] shadow-sm">
            {b.destLabel}
          </span>
        </div>

        {/* Departure Clock Badge at Bottom Inside Arch */}
        <div className="absolute inset-x-[24%] top-[76%] flex items-center justify-center gap-[2.8cqw] rounded-[12px] border border-[#C89B45]/85 bg-[#FDF6E3]/92 px-[3cqw] py-[1.4cqw] shadow-sm">
          <ClockOutlineIcon className="h-[6.8cqw] w-[6.8cqw] shrink-0" color="#8D611D" />
          <div className="text-left">
            <p className="pr-font-serif text-[4.4cqw] font-bold leading-none text-[#5D1418]">
              {b.time}
            </p>
            <p className="pr-font-serif mt-[0.4cqw] text-[2.55cqw] leading-[1.18] text-[#5D1418]">
              {b.departureLine1}
              <br />
              {b.departureLine2}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (kind === "blessings-rsvp") {
    const bl = config.blessings;
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25 }}
        className="pointer-events-none absolute inset-x-[23.5%] top-[23%] bottom-[17%] z-20 flex flex-col items-center justify-center text-center"
      >
        <p className="pr-font-serif italic text-[3.8cqw] font-semibold leading-[1.22] text-[#5C171E]">
          {bl.eldersLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < bl.eldersLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>

        <GoldFloralDivider className="my-[1.5cqw] w-[60%]" color="#C89B45" />

        <p className="pr-font-serif italic text-[3.25cqw] leading-[1.28] text-[#3E241C]">
          {bl.chapterVerse.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < bl.chapterVerse.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>

        <GoldFloralDivider className="my-[1.5cqw] w-[60%]" color="#C89B45" />

        <p className="pr-font-serif italic text-[3.1cqw] font-medium text-[#5C171E]">
          {bl.regardsLabel}
        </p>
        <p className="pr-font-serif mt-[0.2cqw] text-[5.4cqw] font-semibold leading-tight text-[#48231A]">
          {bl.regardsName}
        </p>

        <GoldFloralDivider className="my-[1.5cqw] w-[60%]" color="#C89B45" />

        <p className="pr-font-serif italic text-[3.15cqw] font-semibold text-[#5C171E]">
          {bl.addressHeading}
        </p>
        <p className="pr-font-serif mt-[0.5cqw] text-[2.55cqw] leading-[1.3] text-[#3A241C]">
          {bl.addressLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < bl.addressLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>
      </motion.div>
    );
  }

  return null;
}
