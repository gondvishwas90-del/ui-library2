"use client";

import React, { useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import type { PeacockSceneKind } from "./peacockRoyalData";

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface PeacockPetalsParticlesProps {
  kind: PeacockSceneKind;
}

export default function PeacockPetalsParticles({ kind }: PeacockPetalsParticlesProps) {
  const reduced = useReducedMotion();

  const dustItems = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${Math.round(8 + seeded(i, 11) * 84)}%`,
        top: `${Math.round(8 + seeded(i, 12) * 84)}%`,
        size: Math.round(3 + seeded(i, 13) * 4),
        dx: `${Math.round((seeded(i, 14) - 0.5) * 20)}px`,
        duration: `${(2.8 + seeded(i, 15) * 2.4).toFixed(2)}s`,
        delay: `${-(seeded(i, 16) * 3.5).toFixed(2)}s`,
      })),
    []
  );

  const petalPalette = (() => {
    switch (kind) {
      case "haldi":
        return ["#F5B727", "#E89B1E", "#FCE181", "#F2A829"];
      case "mehndi":
      case "blessings-rsvp":
        return ["#F6A8C0", "#E78AA8", "#FAD3DF", "#EF99B4"];
      case "sunset-varmala":
      case "baraat":
        return ["#B91C2C", "#D63344", "#8E111E", "#E25565"];
      default:
        return null;
    }
  })();

  const petalItems = useMemo(() => {
    if (!petalPalette) return [];
    return Array.from({ length: 11 }, (_, i) => ({
      id: i,
      left: `${Math.round(4 + seeded(i, 31) * 92)}%`,
      size: Math.round(9 + seeded(i, 32) * 7),
      dx: `${Math.round((seeded(i, 33) - 0.35) * 48)}px`,
      duration: `${(6.5 + seeded(i, 34) * 5).toFixed(2)}s`,
      delay: `${-(seeded(i, 35) * 7.5).toFixed(2)}s`,
      opacity: (0.68 + seeded(i, 36) * 0.28).toFixed(2),
      color: petalPalette[i % petalPalette.length],
    }));
  }, [petalPalette]);

  if (reduced) return null;

  const showDust =
    kind === "peacock-doors" ||
    kind === "ganesh-jhula" ||
    kind === "couple-card" ||
    kind === "wedding-arch" ||
    kind === "sunset-varmala" ||
    kind === "reception";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-15 overflow-hidden [container-type:size]"
    >
      {showDust &&
        dustItems.map((d) => (
          <span
            key={`dust-${d.id}`}
            className="pr-dust absolute rounded-full bg-[#FFE9A6] shadow-[0_0_8px_rgba(255,232,160,0.9)]"
            style={{
              left: d.left,
              top: d.top,
              width: `${d.size}px`,
              height: `${d.size}px`,
              ["--pr-dx" as string]: d.dx,
              ["--pr-t" as string]: d.duration,
              ["--pr-d" as string]: d.delay,
            }}
          />
        ))}

      {petalItems.map((p) => (
        <span
          key={`petal-${kind}-${p.id}`}
          className="pr-petal absolute top-0 block"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.25)}px`,
            ["--pr-dx" as string]: p.dx,
            ["--pr-t" as string]: p.duration,
            ["--pr-d" as string]: p.delay,
            ["--pr-o" as string]: p.opacity,
          }}
        >
          <svg
            viewBox="0 0 20 24"
            className="h-full w-full drop-shadow-[0_2px_4px_rgba(60,15,20,0.2)]"
          >
            <path
              d="M10 1C15 4 19 10 17 16C15 21 12 23 10 23C8 23 5 21 3 16C1 10 5 4 10 1Z"
              fill={p.color}
            />
            <path
              d="M10 4V19"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="0.9"
              fill="none"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
