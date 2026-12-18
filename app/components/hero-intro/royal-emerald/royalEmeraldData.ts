export type RoyalEmeraldSceneKind =
  | "couple-cartouche"
  | "welcome-arch"
  | "wax-seal-gate";

export interface RoyalEmeraldScene {
  id: string;
  kind: RoyalEmeraldSceneKind;
  label: string;
  durationMs: number;
}

export interface RoyalEmeraldConfig {
  gateLabel: string;
  hero: {
    eyebrow: string;
    groomName: string;
    groomSubtext: string;
    brideName: string;
    brideSubtext: string;
    scrollLabel: string;
  };
  welcomeArch: {
    messageBeforeNames: string;
    coupleDisplay: string;
    messageAfterNames: string;
  };
  scenes: RoyalEmeraldScene[];
}

export const ROYAL_EMERALD_DATA: RoyalEmeraldConfig = {
  gateLabel: "Tap to Open",
  hero: {
    eyebrow: "We're getting married",
    groomName: "Michael",
    groomSubtext: "Son of Mr. & Mrs. Hernandez",
    brideName: "Andy",
    brideSubtext: "Daughter of Mr. & Mrs. Laurent",
    scrollLabel: "SCROLL",
  },
  welcomeArch: {
    messageBeforeNames: "We are honored to welcome you to the Wedding ceremony of",
    coupleDisplay: "Michael & Andy",
    messageAfterNames:
      "As they begin their journey together in faith and love,\nwe thank you for being part of this blessed occasion",
  },
  scenes: [
    { id: "couple", kind: "couple-cartouche", label: "Couple Introduction", durationMs: 5500 },
    { id: "welcome", kind: "welcome-arch", label: "Welcome Arch", durationMs: 5500 },
    { id: "seal", kind: "wax-seal-gate", label: "Emerald Wax Seal", durationMs: 4200 },
  ],
};
