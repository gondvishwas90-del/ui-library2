"use client";

import React, { useState } from "react";
import sourceFiles from "./royalFestivitiesSource.json";

const USAGE_SNIPPET = `import { RoyalFestivitiesStory } from "./components/our-story/royal-festivities";

export default function OurStoryPage() {
  return <RoyalFestivitiesStory />;
}`;

export default function RoyalFestivitiesCodeViewer() {
  const [expanded, setExpanded] = useState(true);
  const [activeFile, setActiveFile] = useState<string>(sourceFiles[0].filename);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selected =
    sourceFiles.find((f) => f.filename === activeFile) ?? sourceFiles[0];

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Fallback copy
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    }
  };

  const handleCopyAll = () => {
    const bundle = [
      `// Usage:\n${USAGE_SNIPPET}`,
      ...sourceFiles.map(
        (f) => `\n/* ==================== ${f.path} ==================== */\n${f.code}`
      ),
    ].join("\n");
    handleCopy(bundle, "__ALL__");
  };

  return (
    <div className="w-full border-t border-gray-200 bg-neutral-950 text-neutral-100">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="border border-[#dea645]/50 bg-[#dea645]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#f3d489]">
            STANDALONE CODE
          </span>
          <span className="text-xs font-semibold tracking-wide text-neutral-200">
            app/components/our-story/royal-festivities/
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyAll}
            className="cursor-pointer border border-[#dea645]/60 bg-[#dea645]/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#f3d489] transition-colors hover:bg-[#dea645]/25"
          >
            {copiedId === "__ALL__" ? "Copied Full Bundle" : "Copy All Files"}
          </button>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="cursor-pointer border border-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-300 transition-colors hover:border-white/40 hover:text-white"
          >
            {expanded ? "Hide Code" : "Show Code"}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mx-auto max-w-[1440px] px-4 py-5 lg:px-8">
          {/* File Tabs + Quick Requirements */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Source files">
              {sourceFiles.map((file) => {
                const isActive = file.filename === selected.filename;
                return (
                  <button
                    key={file.filename}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFile(file.filename)}
                    className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      isActive
                        ? "border-[#dea645] bg-[#dea645] font-bold text-black"
                        : "border-white/15 bg-neutral-900 text-neutral-300 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {file.filename}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleCopy(selected.code, selected.filename)}
              className="cursor-pointer bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-black transition-colors hover:bg-neutral-200"
            >
              {copiedId === selected.filename
                ? `Copied ${selected.filename}`
                : `Copy ${selected.filename}`}
            </button>
          </div>

          {/* Code Panel */}
          <div className="overflow-hidden border border-white/10 bg-[#0c0c0d]">
            <div className="flex items-center justify-between border-b border-white/10 bg-neutral-900/70 px-4 py-2 font-mono text-[11px] text-neutral-400">
              <span>app/{selected.path}</span>
              <span>{selected.code.split("\n").length} lines · Requires framer-motion</span>
            </div>
            <pre className="max-h-[480px] overflow-auto p-4 font-mono text-xs leading-relaxed text-neutral-200">
              <code>{selected.code}</code>
            </pre>
          </div>

          {/* Assets & Usage Footer Note */}
          <div className="mt-4 grid gap-3 border border-white/10 bg-neutral-900/50 p-4 text-xs text-neutral-300 md:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#dea645]">
                Drop-in Usage
              </p>
              <pre className="mt-2 overflow-x-auto bg-black/60 p-3 font-mono text-[11px] text-neutral-200">
                <code>{USAGE_SNIPPET}</code>
              </pre>
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#dea645]">
                Required Images (`public/templates/royal-gateway/story/`)
              </p>
              <ul className="mt-2 space-y-1 font-mono text-[11px] text-neutral-300">
                <li>timeline-car.webp (420×898)</li>
                <li>blue-mandala.webp (1100×1086) &amp; blue-mandala-640.webp</li>
                <li>scroll/top.webp (1024×800), scroll/body.webp (1024×1110), scroll/bottom.webp (1024×266)</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
