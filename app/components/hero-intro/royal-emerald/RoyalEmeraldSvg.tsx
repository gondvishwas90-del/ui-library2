"use client";

import React from "react";

export function HeartIconSvg({
  className = "w-4 h-4",
  color = "#2F4A3D",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill={color} aria-hidden="true" className={className}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function ChevronDownSvg({
  className = "w-7 h-7",
  color = "#2F4A3D",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={3.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function SculptedRosette({
  size = 84,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const outerPetals = [0, 45, 90, 135, 180, 225, 270, 315];
  const innerPetals = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="reIvoryPetal" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="55%" stopColor="#EDE0C7" />
          <stop offset="100%" stopColor="#C1AB82" />
        </radialGradient>
        <linearGradient id="reGoldRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1DBA9" />
          <stop offset="50%" stopColor="#B8944F" />
          <stop offset="100%" stopColor="#7C5E28" />
        </linearGradient>
        <filter id="reReliefShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#1E3027" floodOpacity="0.38" />
        </filter>
      </defs>

      <g filter="url(#reReliefShadow)">
        {/* Pointed Emerald Star Calyx */}
        {outerPetals.map((deg) => (
          <path
            key={`calyx-${deg}`}
            d="M60 6 L69 27 L60 36 L51 27 Z"
            fill="#4F7060"
            stroke="url(#reGoldRim)"
            strokeWidth="1.4"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}

        {/* Inner Emerald Cushion Ring */}
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="#3E5C4E"
          stroke="url(#reGoldRim)"
          strokeWidth="2.2"
        />

        {/* Secondary Diagonal Cream Petals */}
        {innerPetals.map((deg) => (
          <ellipse
            key={`ipetal-${deg}`}
            cx="60"
            cy="37"
            rx="7.5"
            ry="13"
            fill="#DFCFB0"
            stroke="#9D814B"
            strokeWidth="0.9"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}

        {/* Primary Sculpted 8 Ivory-Cream Lotus Petals */}
        {outerPetals.map((deg) => (
          <path
            key={`opetal-${deg}`}
            d="M60 22 C66.5 29 68 39 60 50 C52 39 53.5 29 60 22 Z"
            fill="url(#reIvoryPetal)"
            stroke="#9E824D"
            strokeWidth="1"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}

        {/* Beaded Gold & Pearl Pistil Center */}
        <circle cx="60" cy="60" r="10.5" fill="#B59049" stroke="#F4DFAD" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="5" fill="#FAF2E1" />
        {outerPetals.map((deg) => (
          <circle
            key={`bead-${deg}`}
            cx="60"
            cy="51.8"
            r="1.7"
            fill="#F8E7BF"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
      </g>
    </svg>
  );
}

export function VerticalVinePillar({
  side,
  className = "",
}: {
  side: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 110 360"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
      style={side === "right" ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        <linearGradient id={`reGold-${side}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8E6F36" />
          <stop offset="45%" stopColor="#E6CE97" />
          <stop offset="100%" stopColor="#A28246" />
        </linearGradient>
      </defs>

      {/* Outer Gold Braided Molding */}
      <rect x="0" y="0" width="9" height="360" fill={`url(#reGold-${side})`} />
      {/* Sage-Emerald Embroidered Fabric Strip */}
      <rect x="9" y="0" width="54" height="360" fill="#4B6B5C" />
      <rect x="13" y="0" width="46" height="360" fill="none" stroke="#85A193" strokeWidth="0.6" strokeOpacity="0.45" />
      {/* Twin Gold Rope Trim bordering Parchment */}
      <rect x="63" y="0" width="5" height="360" fill={`url(#reGold-${side})`} />
      <rect x="70" y="0" width="2" height="360" fill="#C4A66A" fillOpacity="0.7" />

      {/* Undulating Carved Gold Stem inside Emerald Cloth Strip */}
      <path
        d="M36 0 C18 45, 54 90, 36 135 C18 180, 54 225, 36 270 C18 315, 54 338, 36 360"
        stroke="#D9BD82"
        strokeWidth="2.1"
        fill="none"
      />
      {[28, 72, 118, 164, 210, 256, 302, 344].map((y, idx) => {
        const flip = idx % 2 === 0 ? 1 : -1;
        return (
          <g key={y} transform={`translate(36 ${y})`}>
            <ellipse
              cx={11 * flip}
              cy="-5"
              rx="6.5"
              ry="2.8"
              transform={`rotate(${-24 * flip} ${11 * flip} -5)`}
              fill="#DFC690"
              stroke="#7A5F2E"
              strokeWidth="0.6"
            />
            <ellipse
              cx={-9 * flip}
              cy="6"
              rx="5.5"
              ry="2.4"
              transform={`rotate(${22 * flip} ${-9 * flip} 6)`}
              fill="#B99C62"
              stroke="#7A5F2E"
              strokeWidth="0.6"
            />
            {idx % 2 === 1 && (
              <circle cx={6 * flip} cy="2" r="4" fill="#F2E4C8" stroke="#9C7F49" strokeWidth="0.7" />
            )}
          </g>
        );
      })}

      {/* Dainty Gold Leaf Tendril climbing inside Parchment Margin */}
      <path
        d="M84 0 C74 30, 96 60, 84 90 C74 120, 96 150, 84 180 C74 210, 96 240, 84 270 C74 300, 96 330, 84 360"
        stroke="#B69960"
        strokeWidth="1.2"
        fill="none"
      />
      {[24, 60, 96, 132, 168, 204, 240, 276, 312, 348].map((y, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        return (
          <ellipse
            key={`inner-${y}`}
            cx={84 + 6 * dir}
            cy={y}
            rx="4.8"
            ry="2.1"
            transform={`rotate(${-28 * dir} ${84 + 6 * dir} ${y})`}
            fill="#CBB07A"
            stroke="#8B6E3A"
            strokeWidth="0.5"
          />
        );
      })}
    </svg>
  );
}

export function MughalOgeeArchCrest({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 330"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMin slice"
    >
      <defs>
        <linearGradient id="reArchGoldBeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9D7D41" />
          <stop offset="30%" stopColor="#ECD59D" />
          <stop offset="50%" stopColor="#C39E56" />
          <stop offset="70%" stopColor="#ECD59D" />
          <stop offset="100%" stopColor="#9D7D41" />
        </linearGradient>
        <linearGradient id="reArchCloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A6B5C" />
          <stop offset="100%" stopColor="#3B594B" />
        </linearGradient>
        <filter id="reArchShadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#1A2C23" floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Top Woven Emerald Spandrel Field sculpted around Scalloped Ogee Arch */}
      <path
        d="M0 14 H800 V330 L740 330 C740 278, 704 252, 668 238 C646 210, 616 196, 582 192 C558 158, 522 140, 480 134 C448 112, 422 92, 400 66 C378 92, 352 112, 320 134 C278 140, 242 158, 218 192 C184 196, 154 210, 132 238 C96 252, 60 278, 60 330 L0 330 Z"
        fill="url(#reArchCloth)"
      />

      {/* Horizontal Braided Gold Top Beam */}
      <rect x="0" y="0" width="800" height="16" fill="url(#reArchGoldBeam)" />
      <line x1="0" y1="16" x2="800" y2="16" stroke="#F8E9C1" strokeWidth="1" />

      {/* Outer Sculpted Gold Ogee Cusped Rim */}
      <path
        d="M60 330 C60 278, 96 252, 132 238 C154 210, 184 196, 218 192 C242 158, 278 140, 320 134 C352 112, 378 92, 400 66 C422 92, 448 112, 480 134 C522 140, 558 158, 582 192 C616 196, 646 210, 668 238 C704 252, 740 278, 740 330"
        stroke="url(#reArchGoldBeam)"
        strokeWidth="6"
        filter="url(#reArchShadow)"
      />

      {/* Parallel Inner Sage & Gold Trim Line following Cusps */}
      <path
        d="M74 330 C74 286, 108 262, 142 248 C164 222, 192 208, 224 204 C248 172, 282 154, 324 148 C354 128, 378 108, 400 84 C422 108, 446 128, 476 148 C518 154, 552 172, 576 204 C608 208, 636 222, 658 248 C692 262, 726 286, 726 330"
        stroke="#4D6E5F"
        strokeWidth="2.5"
      />
      <path
        d="M84 330 C84 292, 116 270, 150 256 C172 232, 198 220, 230 216 C254 186, 286 168, 328 162 C356 142, 378 124, 400 102 C422 124, 444 142, 472 162 C514 168, 546 186, 570 216 C602 220, 628 232, 650 256 C684 270, 716 292, 716 330"
        stroke="#C5A362"
        strokeWidth="1.5"
      />

      {/* Symmetrical Vine Tendrils sweeping left & right across emerald spandrels */}
      <path
        d="M368 62 C310 52, 238 66, 172 110 C128 138, 76 148, 28 172"
        stroke="#DEC288"
        strokeWidth="2.2"
      />
      <path
        d="M432 62 C490 52, 562 66, 628 110 C672 138, 724 148, 772 172"
        stroke="#DEC288"
        strokeWidth="2.2"
      />

      {/* Small Floret Accents along Spandrels & Arch Interior */}
      {[
        [176, 64],
        [232, 54],
        [568, 54],
        [624, 64],
        [146, 146],
        [654, 146],
        [330, 186],
        [470, 186],
      ].map(([cx, cy], i) => (
        <g key={`floret-${i}`} transform={`translate(${cx} ${cy}) scale(0.42)`}>
          <SculptedRosette size={68} />
        </g>
      ))}

      {/* Side Hero Cream Lotuses framing the Arch */}
      <g transform="translate(36 86)">
        <SculptedRosette size={92} />
      </g>
      <g transform="translate(672 86)">
        <SculptedRosette size={92} />
      </g>

      {/* Center Keystone Lotus Medallion crowning Mughal Apex */}
      <g transform="translate(344 10)">
        <SculptedRosette size={112} />
      </g>

      {/* Pendant Ivory-Gold Relief Cartouche just beneath Arch Apex */}
      <g transform="translate(352 138)">
        <SculptedRosette size={96} />
      </g>
    </svg>
  );
}

export function FullScallopedCartoucheSvg({
  className = "w-full h-full",
}: {
  className?: string;
}) {
  const scallopedLoop =
    "M225 48 C240 76, 268 88, 294 94 C314 114, 336 130, 356 140 C376 160, 392 184, 396 218 L396 582 C392 616, 376 640, 356 660 C336 670, 314 686, 294 706 C268 712, 240 724, 225 752 C210 724, 182 712, 156 706 C136 686, 114 670, 94 660 C74 640, 58 616, 54 582 L54 218 C58 184, 74 160, 94 140 C114 130, 136 114, 156 94 C182 88, 210 76, 225 48 Z";

  return (
    <svg
      viewBox="0 0 450 800"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="reCartGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0D8A1" />
          <stop offset="50%" stopColor="#BC974F" />
          <stop offset="100%" stopColor="#7C5F29" />
        </linearGradient>
        <mask id="reCartMask">
          <rect x="0" y="0" width="450" height="800" fill="white" />
          <path d={scallopedLoop} fill="black" />
        </mask>
      </defs>

      {/* Outer Sage-Emerald Woven Fabric Border outside the Scalloped Cartouche */}
      <g mask="url(#reCartMask)">
        <rect x="0" y="0" width="450" height="800" fill="#476658" />
        {/* Corner & spandrel golden tendrils */}
        <path
          d="M28 52 C80 42, 132 58, 172 90 M422 52 C370 42, 318 58, 278 90 M28 748 C80 758, 132 742, 172 710 M422 748 C370 758, 318 742, 278 710"
          stroke="#DEC288"
          strokeWidth="2"
        />
      </g>

      {/* Outer Braided Gold Frame around 9:16 Perimeter */}
      <rect x="0" y="0" width="450" height="10" fill="url(#reCartGold)" />
      <rect x="0" y="790" width="450" height="10" fill="url(#reCartGold)" />
      <rect x="0" y="0" width="10" height="800" fill="url(#reCartGold)" />
      <rect x="440" y="0" width="10" height="800" fill="url(#reCartGold)" />

      {/* Triple-layered Gold & Emerald Scalloped Rim */}
      <path d={scallopedLoop} stroke="url(#reCartGold)" strokeWidth="4.5" />
      <g transform="translate(225 400) scale(0.95) translate(-225 -400)">
        <path d={scallopedLoop} stroke="#4D6E5F" strokeWidth="2.2" />
      </g>
      <g transform="translate(225 400) scale(0.915) translate(-225 -400)">
        <path d={scallopedLoop} stroke="#C6A665" strokeWidth="1.2" strokeOpacity="0.85" />
      </g>

      {/* Top & Bottom Keystone Rosettes + Corner Accent Medallions */}
      <g transform="translate(181 8)">
        <SculptedRosette size={88} />
      </g>
      <g transform="translate(181 704)">
        <SculptedRosette size={88} />
      </g>
      <g transform="translate(189 92)">
        <SculptedRosette size={72} />
      </g>
      <g transform="translate(189 636)">
        <SculptedRosette size={72} />
      </g>
      {[
        [36, 36],
        [366, 36],
        [36, 716],
        [366, 716],
      ].map(([x, y], i) => (
        <g key={`cmed-${i}`} transform={`translate(${x} ${y})`}>
          <SculptedRosette size={48} />
        </g>
      ))}
    </svg>
  );
}

