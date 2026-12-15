"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const P = {
  swingAt: 0.9,
  swing: 2.6,
  pushAt: 1.5,
  push: 3,
  floodAt: 3.3,
  done: 4.6,
};

const STAGE_ASPECT = 1.7768331562167907;

export default function RoyalGateway() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [opening, setOpening] = useState(false);
  const [opened, setOpened] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!opening) return;
    const timer = setTimeout(() => {
      setOpened(true);
    }, P.done * 1000);
    return () => clearTimeout(timer);
  }, [opening]);

  const handleOpen = () => {
    if (opening || opened) return;
    setOpening(true);
  };

  const handleReplay = () => {
    setOpened(false);
    setOpening(false);
    setCycle((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      className={`rgw-root w-full bg-[#ffe4b3] text-[#39150f] border-b border-[#dea645]/30 font-cormorant ${
        !inView ? "rgw-paused" : ""
      }`}
    >
      <SectionHeader
        number="01"
        title="ROYAL GATEWAY — EXACT STEP 1"
        description=""
      />

      {/* Phone-Responsive Centered Stage (container-type: size for exact cover-locked coordinates) */}
      <div className="w-full py-0 sm:py-6 flex justify-center bg-[#ffe4b3]">
        <div className="relative w-full max-w-[1140px] h-[85vh] min-h-[620px] sm:rounded-2xl overflow-hidden bg-[#ffe4b3] [container-type:size] shadow-[0_24px_80px_rgba(57,21,15,0.18)] border border-[#dea645]/30">
        {/* Step 2 Destination Placeholder (revealed after 4.6s cream flood) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#ffe4b3] px-6 text-center">
          <p className="font-cinzel-decorative text-xs tracking-[0.4em] text-[#b16f23]">
            GATEWAY OPENED · READY FOR STEP 2
          </p>
          <h2 className="mt-3 font-great-vibes text-5xl sm:text-7xl text-[#9e141e]">
            Rahul &amp; Priya
          </h2>
          <button
            type="button"
            onClick={handleReplay}
            className="mt-6 px-6 py-2.5 rounded-full rgw-bg-gold-grad text-[#39150f] font-cinzel-decorative text-xs font-bold tracking-[0.25em] shadow-md hover:brightness-105 transition cursor-pointer"
          >
            REPLAY GATEWAY ↺
          </button>
        </div>

        {/* Exact Royal Gateway Overlay */}
        <AnimatePresence>
          {!opened && (
            <motion.div
              key={cycle}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1 }}
              className="absolute inset-0 z-30 overflow-hidden bg-[#080e2c] [container-type:size]"
            >
              {/* Aspect-Locked 3D Stage */}
              <motion.div
                className="absolute left-1/2 top-1/2 will-change-transform"
                style={{
                  width: `max(100cqw, calc(100cqh * ${STAGE_ASPECT}))`,
                  aspectRatio: `${STAGE_ASPECT} / 1`,
                  x: "-50%",
                  y: "-50%",
                  transformOrigin: "50.12% 69.18%",
                  perspective: 1400,
                  perspectiveOrigin: "50.12% 69.18%",
                }}
                initial={{ scale: 1.08, opacity: 0 }}
                animate={
                  opening
                    ? { scale: [1, 1.08, 5.5], opacity: 1 }
                    : { scale: 1, opacity: 1 }
                }
                transition={
                  opening
                    ? {
                        scale: {
                          duration: P.pushAt + P.push,
                          times: [0, P.pushAt / (P.pushAt + P.push), 1],
                          ease: ["easeOut", [0.7, 0, 0.3, 1]],
                        },
                        opacity: { duration: 0.3 },
                      }
                    : {
                        opacity: { duration: 1.2 },
                        scale: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
                      }
                }
              >
                {/* Archway & 5 Peacocks */}
                <img
                  src="/templates/royal-gateway/gate/peacock-hd.webp"
                  alt="Palace gate"
                  className="absolute inset-0 h-full w-full will-change-transform"
                  style={{ transform: "translateZ(0)" }}
                />

                {/* Inner Glow Opening Behind Doors */}
                <div
                  className="absolute"
                  style={{
                    left: "42.105%",
                    top: "46.759%",
                    height: "44.846%",
                    width: "calc(8.014% + 8.014%)",
                    maskImage:
                      "url(/templates/royal-gateway/gate/peacock-opening.png)",
                    maskSize: "100% 100%",
                    WebkitMaskImage:
                      "url(/templates/royal-gateway/gate/peacock-opening.png)",
                    WebkitMaskSize: "100% 100%",
                    background:
                      "radial-gradient(ellipse at 50% 60%, var(--rgw-background) 55%, var(--rgw-gold) 115%)",
                  }}
                />

                {/* Left Wooden Door */}
                <motion.img
                  src="/templates/royal-gateway/gate/peacock-left-hd.webp"
                  alt=""
                  className="absolute max-w-none"
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={
                    opening
                      ? { rotateY: 86, opacity: 0.72 }
                      : { rotateY: 0, opacity: 1 }
                  }
                  style={{
                    left: "42.105%",
                    width: "8.014%",
                    top: "46.759%",
                    height: "44.846%",
                    transformOrigin: "left center",
                    willChange: "transform, opacity",
                    backfaceVisibility: "hidden",
                  }}
                  transition={{
                    delay: opening ? P.swingAt : 0,
                    duration: opening ? P.swing : 0,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                />

                {/* Right Wooden Door */}
                <motion.img
                  src="/templates/royal-gateway/gate/peacock-right-hd.webp"
                  alt=""
                  className="absolute max-w-none"
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={
                    opening
                      ? { rotateY: -86, opacity: 0.72 }
                      : { rotateY: 0, opacity: 1 }
                  }
                  style={{
                    left: "50.12%",
                    width: "8.014%",
                    top: "46.759%",
                    height: "44.846%",
                    transformOrigin: "right center",
                    willChange: "transform, opacity",
                    backfaceVisibility: "hidden",
                  }}
                  transition={{
                    delay: opening ? P.swingAt : 0,
                    duration: opening ? P.swing : 0,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                />

                {/* Center "TAP TO OPEN" Cue */}
                <AnimatePresence>
                  {!opening && (
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute flex flex-col items-center gap-2"
                      style={{
                        left: "50.12%",
                        top: "69.18%",
                        transform: "translateX(-50%) translateY(-50%)",
                      }}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.6 }}
                      transition={
                        opening
                          ? { duration: 0.5 }
                          : {
                              duration: 0.8,
                              delay: 1.6,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                    >
                      <span className="relative flex h-12 w-12 items-center justify-center">
                        <span
                          className="rgw-ring absolute inset-0 rounded-full border border-[#dea645]"
                          style={
                            {
                              "--rgw-time": "1.8s",
                              "--rgw-delay": "0s",
                              "--rgw-from": "1",
                              "--rgw-scale": "2.1",
                            } as React.CSSProperties
                          }
                        />
                        <span
                          className="rgw-ring absolute inset-0 rounded-full border border-[#dea645]"
                          style={
                            {
                              "--rgw-time": "1.8s",
                              "--rgw-delay": "0.9s",
                              "--rgw-from": "1",
                              "--rgw-scale": "2.1",
                            } as React.CSSProperties
                          }
                        />
                        <span
                          className="rgw-bg-gold-grad rgw-shadow-royal rgw-breathe flex h-12 w-12 items-center justify-center rounded-full text-[#39150f]"
                          style={
                            {
                              "--rgw-time": "1.8s",
                              "--rgw-scale": "0.9",
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                            aria-hidden="true"
                          >
                            <path d="M22 14a8 8 0 0 1-8 8" />
                            <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                            <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
                            <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
                            <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                          </svg>
                        </span>
                      </span>
                      <span className="rounded-full bg-[#080e2c]/60 px-3 py-1 font-cinzel-decorative text-[0.6rem] tracking-[0.3em] text-[#fbedd1]">
                        TAP TO OPEN
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Center Door Seam Light Crack */}
                <motion.div
                  aria-hidden="true"
                  className="absolute w-[0.5%] rounded-full bg-white blur-[2px]"
                  style={{
                    left: "50.12%",
                    top: "46.759%",
                    height: "44.846%",
                    transform: "translateX(-50%)",
                    transformOrigin: "center center",
                  }}
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={
                    opening
                      ? { opacity: [0, 1, 1, 0], scaleY: [0, 1, 1, 1] }
                      : { opacity: 0, scaleY: 0 }
                  }
                  transition={{
                    duration: P.swingAt + 0.9,
                    times: [0, 0.45, 0.8, 1],
                    ease: "easeOut",
                  }}
                />
              </motion.div>

              {/* Floating Gold Dust Particles (16 spans) */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {Array.from({ length: 16 }).map((_, i) => (
                  <span
                    key={i}
                    className={`rgw-dust absolute bottom-0 h-1.5 w-1.5 rounded-full bg-[#dea645] ${
                      i >= 8 ? "hidden md:block" : ""
                    }`}
                    style={
                      {
                        left: `${(53 * i + 7) % 100}%`,
                        "--rgw-time": `${7 + (i % 5) * 1.6}s`,
                        "--rgw-delay": `${0.55 * i}s`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>

              {/* Radial Vignette Overlay */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at center, transparent 45%, rgba(17, 2, 0, 0.75))",
                }}
                initial={{ opacity: 0.55 }}
                animate={{ opacity: opening ? 1 : 0.55 }}
                transition={{ duration: 0.9 }}
              />

              {/* Cream Flood Transition Overlay */}
              <motion.div
                className="pointer-events-none absolute inset-0 bg-[#ffe4b3]"
                initial={{ opacity: 0 }}
                animate={{ opacity: opening ? 1 : 0 }}
                transition={{
                  delay: opening ? P.floodAt : 0,
                  duration: opening ? 1.2 : 0.2,
                  ease: "easeIn",
                }}
              />

              {/* Full-Screen Clickable Hit Target */}
              <button
                type="button"
                aria-label="Open the palace gates"
                data-open-invitation="true"
                onClick={handleOpen}
                className="absolute inset-0 h-full w-full cursor-pointer"
              />

              {/* Bottom Couple Title Overlay */}
              <AnimatePresence>
                {!opening && (
                  <motion.div
                    className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-[#080e2c]/85 via-[#080e2c]/45 to-transparent px-6 pb-10 pt-28 text-center text-[#fbedd1]"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={{
                      hidden: {},
                      visible: {
                        transition: {
                          staggerChildren: 0.25,
                          delayChildren: 0.9,
                        },
                      },
                      exit: {
                        opacity: 0,
                        y: 40,
                        transition: { duration: 0.6 },
                      },
                    }}
                  >
                    <motion.p
                      variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                      }}
                      className="font-cinzel-decorative text-xs tracking-[0.4em] text-[#dea645]"
                    >
                      THE WEDDING OF
                    </motion.p>
                    <motion.p
                      variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                      }}
                      className="font-great-vibes text-5xl drop-shadow-lg md:text-6xl"
                    >
                      Rahul &amp; Priya
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
