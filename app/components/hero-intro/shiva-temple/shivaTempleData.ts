export type ShivaSceneKind =
  | "celestial-hands"
  | "sacred-feet"
  | "beach-abhishekam"
  | "sunlit-rings"
  | "ganesha-family"
  | "mandap-exchange"
  | "closing-shivling";

export interface ShivaSceneItem {
  id: string;
  kind: ShivaSceneKind;
  label: string;
  durationMs: number;
}

export interface ShivaTempleConfig {
  assetBase: string;
  monogramLeft: string;
  monogramRight: string;
  beachLines: {
    line1: string;
    line2: string;
    onWord: string;
    date: string;
    atWord: string;
    venue: string;
  };
  blessLines: {
    line1: string;
    byWord: string;
    line2: string;
  };
  familyCard: {
    invocations: string[];
    blessingLead: string;
    blessingsBy: string;
    joyLead: string;
    hosts: string;
    inviteLine: string;
    groomName: string;
    connector: string;
    brideName: string;
    brideParents: string;
  };
  mandapCard: {
    title: string;
    dateTime: string;
    venue: string;
  };
  closingCard: {
    requestText: string;
    regards: string;
    families: string[];
  };
  scenes: ShivaSceneItem[];
}

export const SHIVA_TEMPLE_DATA: ShivaTempleConfig = {
  assetBase: "/templates/hero-shiva-temple",
  monogramLeft: "स",
  monogramRight: "R",
  beachLines: {
    line1: "A BEAUTIFUL BEGINNING",
    line2: "OF FOREVER",
    onWord: "ON",
    date: "SUNDAY, 19 APRIL, 2026",
    atWord: "AT",
    venue: "GAURI SHANKAR TEMPLE",
  },
  blessLines: {
    line1: "A UNION BLESSED",
    byWord: "BY",
    line2: "SHIV & SHAKTI",
  },
  familyCard: {
    invocations: [
      "|| SHRI GANESHAY NAMAH ||",
      "|| JAI SACHIDANAND JI ||",
      "|| JAI GURU JI! SHUKRANA GURU JI ||",
    ],
    blessingLead: "WITH THE BLESSINGS OF ALMIGHTY",
    blessingsBy: "LT. RAMVATI DEVI &\nLT. LAKHPAT SINGH SOAM",
    joyLead: "AND WITH THE IMMENSE JOY",
    hosts: "SMT. MEENAL AHUJA &\nLT. SH. NANDA AHUJA",
    inviteLine:
      "CORDIALLY INVITE YOU TO GRACE THE\nENGAGEMENT CEREMONY OF THEIR BELOVED SON",
    groomName: "SATYA",
    connector: "WITH",
    brideName: "RUPAL",
    brideParents: "(D/O SMT. NISHA KARMANI &\nSH. DEENESH KARMANI)",
  },
  mandapCard: {
    title: "Engagement",
    dateTime: "Sunday, 19 April 2026 | 7:00 PM",
    venue: "Venue: Gauri Shankar Temple",
  },
  closingCard: {
    requestText:
      "REQUEST THE PLEASURE OF\nYOUR PRESENCE AT THE\nENGAGEMENT CEREMONY\nOF SATYA & RUPAL",
    regards: "WITH WARM REGARDS",
    families: ["AHUJA FAMILY", "KARMANI FAMILY"],
  },
  scenes: [
    { id: "hands", kind: "celestial-hands", label: "Celestial Hands", durationMs: 4200 },
    { id: "feet", kind: "sacred-feet", label: "Sacred Steps", durationMs: 4000 },
    { id: "beach", kind: "beach-abhishekam", label: "Sacred Abhishekam", durationMs: 4800 },
    { id: "rings", kind: "sunlit-rings", label: "Shiv & Shakti Blessing", durationMs: 4200 },
    { id: "family", kind: "ganesha-family", label: "Family Invitation", durationMs: 5800 },
    { id: "mandap", kind: "mandap-exchange", label: "Temple Engagement", durationMs: 5000 },
    { id: "closing", kind: "closing-shivling", label: "With Warm Regards", durationMs: 4800 },
  ],
};
