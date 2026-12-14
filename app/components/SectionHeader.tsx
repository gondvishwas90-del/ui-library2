import React from "react";

interface SectionHeaderProps {
  number: string;
  title: string;
  description: string;
  dark?: boolean;
}

export default function SectionHeader({
  number,
  title,
  description,
  dark = false,
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 lg:px-8 py-4 border-b ${
        dark
          ? "bg-black text-white border-white/15"
          : "bg-white text-black border-gray-200"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`text-[11px] font-mono font-bold px-2 py-0.5 border ${
            dark
              ? "border-white/30 text-white/90"
              : "border-black/20 text-black"
          }`}
        >
          {number}
        </span>
        <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em]">
          {title}
        </h3>
      </div>
      <p
        className={`text-xs tracking-wide ${
          dark ? "text-gray-400" : "text-gray-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
