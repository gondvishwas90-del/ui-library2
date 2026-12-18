"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface RubyGlitterCanvasProps {
  dispersing: boolean;
  onDispersed?: () => void;
}

interface Speck {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  phase: number;
  speed: number;
}

const RUBY_PALETTE = [
  "#5a0816",
  "#7b0d1f",
  "#9f172b",
  "#c22b40",
  "#e24c62",
  "#d9b47c",
  "#f3dcae",
  "#fff7ee",
];

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function RubyGlitterCanvas({
  dispersing,
  onDispersed,
}: RubyGlitterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const disperseRef = useRef(dispersing);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.6,
    active: false,
  });

  useEffect(() => {
    disperseRef.current = dispersing;
  }, [dispersing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();

    const specks: Speck[] = Array.from({ length: 420 }, (_, i) => {
      const roll = seeded(i, 7);
      const color =
        roll > 0.94
          ? RUBY_PALETTE[7]
          : roll > 0.82
            ? RUBY_PALETTE[5 + (i % 2)]
            : RUBY_PALETTE[i % 5];
      return {
        x: seeded(i, 1),
        y: seeded(i, 2),
        r: 0.8 + seeded(i, 3) * (roll > 0.92 ? 2.6 : 1.7),
        vx: (seeded(i, 4) - 0.5) * 0.012,
        vy: -(0.004 + seeded(i, 5) * 0.018),
        color,
        alpha: 0.35 + seeded(i, 6) * 0.65,
        phase: seeded(i, 8) * Math.PI * 2,
        speed: 1.5 + seeded(i, 9) * 3.0,
      };
    });

    let startDisperseAt = 0;
    let triggeredDone = false;

    const render = (now: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Base radial velvet gradient
      const bg = ctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        w * 0.08,
        w * 0.5,
        h * 0.5,
        h * 0.72
      );
      bg.addColorStop(0, "#420712");
      bg.addColorStop(0.55, "#240309");
      bg.addColorStop(1, "#120104");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const t = now * 0.001;
      if (disperseRef.current && startDisperseAt === 0) {
        startDisperseAt = now;
      }
      if (!disperseRef.current) {
        startDisperseAt = 0;
        triggeredDone = false;
      }

      const elapsed = startDisperseAt > 0 ? (now - startDisperseAt) / 1000 : 0;

      for (const s of specks) {
        let px = s.x * w;
        let py = s.y * h;
        let a = s.alpha * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase));

        if (!reduced && pointerRef.current.active && !disperseRef.current) {
          const dx = px - pointerRef.current.x * w;
          const dy = py - pointerRef.current.y * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 75 * dpr && dist > 1) {
            const push = (1 - dist / (75 * dpr)) * 14 * dpr;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }

        if (disperseRef.current && !reduced) {
          const dx = s.x - 0.5;
          const dy = s.y - 0.62;
          const boost = elapsed * elapsed * 1.4;
          px += (dx * 0.9 + s.vx * 18) * boost * w;
          py += (dy * 0.7 - 0.45 + s.vy * 18) * boost * h;
          a *= Math.max(0, 1 - elapsed * 1.05);
        }

        if (a <= 0.01) continue;

        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (disperseRef.current && !triggeredDone && elapsed >= 0.85) {
        triggeredDone = true;
        onDispersed?.();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [onDispersed, reduced]);

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - r.left) / Math.max(1, r.width),
          y: (e.clientY - r.top) / Math.max(1, r.height),
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className="h-full w-full block"
    />
  );
}
