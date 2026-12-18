export type RubySceneKind = "glitter-gate" | "spotlight-hero" | "lace-letter";

export interface RubySceneItem {
  id: string;
  kind: RubySceneKind;
  label: string;
  durationMs: number;
}

export interface RubyGlitterConfig {
  gate: {
    topHint: string;
    monogram: string;
    headline: string;
    subHint: string;
    buttonLabel: string;
  };
  hero: {
    eyebrow: string;
    brideName: string;
    groomName: string;
    inviteLine: string;
    date: string;
    venue: string;
  };
  letter: {
    salutation: string;
    brideLabel: string;
    brideParents: string;
    groomLabel: string;
    groomParents: string;
    body: string;
    signature: string;
  };
  scenes: RubySceneItem[];
}

export const RUBY_GLITTER_DATA: RubyGlitterConfig = {
  gate: {
    topHint: "An invitation is hiding under the glitter",
    monogram: "K  &  M",
    headline: "Blow on the glitter",
    subHint: "or simply tap",
    buttonLabel: "Tap to disperse glitter",
  },
  hero: {
    eyebrow: "Together with their families",
    brideName: "Kanishka",
    groomName: "Mukul",
    inviteLine: "invite you to celebrate their engagement",
    date: "24  01  2027",
    venue: "The Mayfair Grand, Sector-134, Noida",
  },
  letter: {
    salutation: "Dear family and friends",
    brideLabel: "Bride · Kanishka Bhati",
    brideParents: "Sushil & Savita Bhati",
    groomLabel: "Groom · Mukul Panwar",
    groomParents: "Anirudh & Mamta Panwar",
    body: "With the blessings of our families, we joyfully invite you to celebrate our engagement on 24th January, 2027 from 3 pm onwards—an afternoon of music, warmth and celebration.",
    signature: "Kanishka & Mukul",
  },
  scenes: [
    { id: "glitter", kind: "glitter-gate", label: "Ruby Glitter Gate", durationMs: 4800 },
    { id: "spotlight", kind: "spotlight-hero", label: "Kanishka & Mukul", durationMs: 6200 },
    { id: "letter", kind: "lace-letter", label: "Bordeaux Lace Letter", durationMs: 6400 },
  ],
};
