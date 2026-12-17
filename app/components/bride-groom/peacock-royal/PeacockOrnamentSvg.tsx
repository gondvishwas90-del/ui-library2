"use client";

import React from "react";

export function GoldFloralDivider({
  className = "w-[46%] h-auto",
  color = "#C89B45",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <line x1="8" y1="10" x2="88" y2="10" stroke={color} strokeWidth="0.9" strokeOpacity="0.85" />
      <line x1="132" y1="10" x2="212" y2="10" stroke={color} strokeWidth="0.9" strokeOpacity="0.85" />
      <path
        d="M110 3C112 7 115 8.5 119 10C115 11.5 112 13 110 17C108 13 105 11.5 101 10C105 8.5 108 7 110 3Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.22"
      />
      <path
        d="M101 10C96 6.5 92 7.5 90 10C92 12.5 96 13.5 101 10ZM119 10C124 6.5 128 7.5 130 10C128 12.5 124 13.5 119 10Z"
        stroke={color}
        strokeWidth="0.9"
        fill={color}
        fillOpacity="0.16"
      />
      <circle cx="96" cy="5.5" r="1.2" fill={color} />
      <circle cx="124" cy="5.5" r="1.2" fill={color} />
      <circle cx="96" cy="14.5" r="1.2" fill={color} />
      <circle cx="124" cy="14.5" r="1.2" fill={color} />
    </svg>
  );
}

export function HeartDivider({
  className = "w-[48%] h-auto",
  color = "#C89B45",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 220 20" fill="none" aria-hidden="true" className={className}>
      <line x1="8" y1="10" x2="94" y2="10" stroke={color} strokeWidth="0.9" strokeOpacity="0.85" />
      <line x1="126" y1="10" x2="212" y2="10" stroke={color} strokeWidth="0.9" strokeOpacity="0.85" />
      <circle cx="92" cy="10" r="1.6" fill={color} />
      <circle cx="128" cy="10" r="1.6" fill={color} />
      <path
        d="M110 15.8C110 15.8 102.5 11 102.5 7.2C102.5 5 104.2 3.5 106.2 3.5C107.8 3.5 109.2 4.4 110 5.8C110.8 4.4 112.2 3.5 113.8 3.5C115.8 3.5 117.5 5 117.5 7.2C117.5 11 110 15.8 110 15.8Z"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.18"
      />
    </svg>
  );
}

export function FlourishSprig({
  className = "w-5 h-5",
  color = "#C89B45",
  flip = false,
}: {
  className?: string;
  color?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M4 22C12 20 18 13 28 6M14 17C14 12 17 8 21 6M19 13C22 14 26 14 31 11M9 20C9 15 11 12 14 10"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <ellipse cx="22" cy="5.5" rx="2.5" ry="1.3" transform="rotate(-28 22 5.5)" fill={color} />
      <ellipse cx="30" cy="11" rx="2.5" ry="1.2" transform="rotate(-10 30 11)" fill={color} />
      <ellipse cx="14.5" cy="9.5" rx="2.2" ry="1.1" transform="rotate(-35 14.5 9.5)" fill={color} />
    </svg>
  );
}

export function SmallBlossomIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="12"
          cy="6.3"
          rx="3.2"
          ry="4.9"
          fill="#FFF8EC"
          stroke="#D7B265"
          strokeWidth="0.6"
          transform={`rotate(${deg} 12 12)`}
        />
      ))}
      <circle cx="12" cy="12" r="2.6" fill="#D49A3A" />
    </svg>
  );
}

export function CalendarOutlineIcon({
  className = "w-4 h-4",
  color = "#EED5A5",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.2" stroke={color} strokeWidth="1.5" />
      <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" stroke={color} strokeWidth="1.4" />
      <line x1="8" y1="2.8" x2="8" y2="6.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="16" y1="2.8" x2="16" y2="6.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="7" y="12.2" width="2.2" height="2" rx="0.4" fill={color} />
      <rect x="10.9" y="12.2" width="2.2" height="2" rx="0.4" fill={color} />
      <rect x="14.8" y="12.2" width="2.2" height="2" rx="0.4" fill={color} />
      <rect x="7" y="15.8" width="2.2" height="2" rx="0.4" fill={color} />
      <rect x="10.9" y="15.8" width="2.2" height="2" rx="0.4" fill={color} />
    </svg>
  );
}

export function ClockOutlineIcon({
  className = "w-4 h-4",
  color = "#5B1517",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.2" stroke={color} strokeWidth="1.5" />
      <path d="M12 6.8V12.2L15.6 14.3" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MughalWeddingArchSvg({ className = "w-full h-full" }: { className?: string }) {
  const outerPath =
    "M210 22 C226 52, 248 70, 272 78 C294 86, 314 106, 326 130 C354 134, 374 156, 376 184 C378 214, 360 238, 344 252 L352 282 C368 310, 366 362, 356 430 L348 594 C344 624, 320 634, 290 634 L244 634 C228 634, 218 642, 210 652 C202 642, 192 634, 176 634 L130 634 C100 634, 76 624, 72 594 L64 430 C54 362, 52 310, 68 282 L76 252 C60 238, 42 214, 44 184 C46 156, 66 134, 94 130 C106 106, 126 86, 148 78 C172 70, 194 52, 210 22 Z";

  return (
    <svg
      viewBox="0 0 420 676"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="prArchGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="45%" stopColor="#E6B655" />
          <stop offset="100%" stopColor="#B87F24" />
        </linearGradient>
        <filter id="prArchGlow" x="-12%" y="-12%" width="124%" height="124%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#FFE79E" floodOpacity="0.65" />
        </filter>
      </defs>

      {/* Frosted warm ivory translucent glass surface */}
      <path d={outerPath} fill="rgba(255, 248, 232, 0.72)" />

      {/* Outer luminous metallic gold border */}
      <path
        d={outerPath}
        stroke="url(#prArchGold)"
        strokeWidth="3.2"
        filter="url(#prArchGlow)"
      />

      {/* Inner fine gold inset trim */}
      <g transform="translate(210 338) scale(0.955) translate(-210 -338)">
        <path
          d={outerPath}
          stroke="#C8933A"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
      </g>

      {/* Crown lotus filigree */}
      <path
        d="M210 56 C214 68, 222 72, 228 76 C220 78, 215 84, 210 92 C205 84, 200 78, 192 76 C198 72, 206 68, 210 56 Z"
        fill="#D69E36"
        fillOpacity="0.55"
        stroke="#B07922"
        strokeWidth="0.9"
      />
      <circle cx="210" cy="98" r="2" fill="#B07922" />
      <circle cx="210" cy="105" r="1.4" fill="#B07922" />
    </svg>
  );
}

export function MaroonScallopedRibbonSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 92"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="prMaroonGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6D151B" />
          <stop offset="50%" stopColor="#5E1216" />
          <stop offset="100%" stopColor="#460B0F" />
        </linearGradient>
      </defs>
      <path
        d="M180 6 C196 16, 218 18, 240 16 C272 14, 304 18, 326 28 C338 34, 344 42, 348 46 C344 50, 338 58, 326 64 C304 74, 272 78, 240 76 C218 74, 196 76, 180 86 C164 76, 142 74, 120 76 C88 78, 56 74, 34 64 C22 58, 16 50, 12 46 C16 42, 22 34, 34 28 C56 18, 88 14, 120 16 C142 18, 164 16, 180 6 Z"
        fill="url(#prMaroonGrad)"
        stroke="#DFB565"
        strokeWidth="2.4"
      />
      <g transform="translate(180 46) scale(0.955, 0.88) translate(-180 -46)">
        <path
          d="M180 6 C196 16, 218 18, 240 16 C272 14, 304 18, 326 28 C338 34, 344 42, 348 46 C344 50, 338 58, 326 64 C304 74, 272 78, 240 76 C218 74, 196 76, 180 86 C164 76, 142 74, 120 76 C88 78, 56 74, 34 64 C22 58, 16 50, 12 46 C16 42, 22 34, 34 28 C56 18, 88 14, 120 16 C142 18, 164 16, 180 6 Z"
          stroke="#F6DDA0"
          strokeWidth="1.1"
          strokeOpacity="0.85"
        />
      </g>
    </svg>
  );
}

export function BaraatRouteSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 48" fill="none" aria-hidden="true" className={className}>
      {/* Dashed curved journey trail */}
      <path
        d="M22 24 C56 36, 124 36, 158 24"
        stroke="#5D1418"
        strokeWidth="1.6"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      {/* Left origin pin */}
      <path
        d="M22 8 C17.5 8 14 11.5 14 16 C14 21.5 22 29 22 29 C22 29 30 21.5 30 16 C30 11.5 26.5 8 22 8 Z"
        fill="#7C161D"
        stroke="#F6E5BE"
        strokeWidth="1.2"
      />
      <circle cx="22" cy="15.8" r="3" fill="#FFF8EC" />
      {/* Right destination pin */}
      <path
        d="M158 8 C153.5 8 150 11.5 150 16 C150 21.5 158 29 158 29 C158 29 166 21.5 166 16 C166 11.5 162.5 8 158 8 Z"
        fill="#7C161D"
        stroke="#F6E5BE"
        strokeWidth="1.2"
      />
      <circle cx="158" cy="15.8" r="3" fill="#FFF8EC" />
      {/* Mini vintage crimson wedding bus */}
      <g transform="translate(88 18) rotate(-8)">
        <rect x="-15" y="-9" width="30" height="16" rx="3.5" fill="#8C1821" stroke="#DFB565" strokeWidth="1" />
        <rect x="-12" y="-6.5" width="7" height="5.5" rx="1" fill="#FDEBC8" />
        <rect x="-3" y="-6.5" width="7" height="5.5" rx="1" fill="#FDEBC8" />
        <rect x="6" y="-6.5" width="6" height="5.5" rx="1" fill="#FDEBC8" />
        <circle cx="-8.5" cy="7.5" r="3.2" fill="#2A120E" stroke="#DFB565" strokeWidth="0.9" />
        <circle cx="8.5" cy="7.5" r="3.2" fill="#2A120E" stroke="#DFB565" strokeWidth="0.9" />
      </g>
    </svg>
  );
}
