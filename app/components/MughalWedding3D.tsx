"use client";

import React from "react";
import SectionHeader from "./SectionHeader";

export default function MughalWedding3D() {
  return (
    <section className="w-full bg-[#120e0c] text-[#f7f1e7] border-b border-white/15">
      <SectionHeader
        number="03"
        title="MUGHAL ROYAL WEDDING INVITE"
        description="Exact reference showcase — luxury animated Mughal wedding invitation"
        dark
      />

      <div className="py-10 px-4 flex flex-col items-center justify-center">
        <div className="w-full max-w-[600px] rounded-3xl overflow-hidden border border-[#d4af7a]/35 shadow-[0_30px_80px_rgba(0,0,0,0.85)] bg-white">
          <iframe
            src="https://assets.pinterest.com/ext/embed.html?id=941111653407531531"
            height="1167"
            width="600"
            frameBorder="0"
            scrolling="no"
            className="w-full"
            title="Mughal Royal Wedding Invite"
          />
        </div>
      </div>
    </section>
  );
}
