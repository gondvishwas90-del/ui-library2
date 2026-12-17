export type RingSceneMotion =
  | "dolly-in"
  | "couple-walk"
  | "rear-follow"
  | "pan-gentle"
  | "soft-push"
  | "card-hold"
  | "ring-focus";

export interface RingSceneItem {
  id: string;
  label: string;
  eyebrow: string;
  caption?: string;
  image: string;
  durationMs: number;
  motion: RingSceneMotion;
  isCard?: boolean;
  hasRingGlint?: boolean;
}

export interface RingInvitationCopy {
  prelude: string;
  brideName: string;
  groomName: string;
  joinText: string;
  date: string;
  time: string;
  venueLabel: string;
  venueLines: string[];
}

export interface RingCeremonyConfig {
  ceremonyTitle: string;
  assetBase: string;
  invitation: RingInvitationCopy;
  scenes: RingSceneItem[];
}

export const RING_CEREMONY_DATA: RingCeremonyConfig = {
  ceremonyTitle: "Ring Ceremony",
  assetBase: "/templates/hero-ring-ceremony",
  invitation: {
    prelude:
      "As we celebrate\nthe beginning of a beautiful\njourney filled with love, laughter,\nand togetherness.",
    groomName: "Ryan",
    brideName: "Seerat",
    joinText: "Your presence will make this\noccasion truly special.",
    date: "Oct 20th | 2026",
    time: "7:30 pm Onwards",
    venueLabel: "Venue",
    venueLines: ["Le Méridien", "Connaught Place", "New Delhi"],
  },
  scenes: [
    {
      id: "aisle",
      label: "The Garden Aisle",
      eyebrow: "CHAPTER 01",
      caption: "Under ivory blooms & crystal chandeliers",
      image: "scene-1-aisle.webp",
      durationMs: 4200,
      motion: "dolly-in",
    },
    {
      id: "entrance",
      label: "Couple Entrance",
      eyebrow: "CHAPTER 02",
      caption: "Walking hand-in-hand into forever",
      image: "scene-2-entrance.webp",
      durationMs: 4800,
      motion: "couple-walk",
    },
    {
      id: "pavilion-walk",
      label: "Toward the Pavilion",
      eyebrow: "CHAPTER 03",
      caption: "Stepping toward the floral altar",
      image: "scene-3-walk.webp",
      durationMs: 4200,
      motion: "rear-follow",
    },
    {
      id: "presentation",
      label: "Blessings & Ring Box",
      eyebrow: "CHAPTER 04",
      caption: "Warm blessings & cherished traditions",
      image: "scene-4-presentation.webp",
      durationMs: 4500,
      motion: "pan-gentle",
    },
    {
      id: "exchange",
      label: "The Ring Exchange",
      eyebrow: "CHAPTER 05",
      caption: "A promise sealed in diamond light",
      image: "scene-5-exchange.webp",
      durationMs: 4500,
      motion: "soft-push",
    },
    {
      id: "invitation-card",
      label: "The Invitation",
      eyebrow: "CHAPTER 06",
      image: "scene-6-card-bg.webp",
      durationMs: 6500,
      motion: "card-hold",
      isCard: true,
    },
    {
      id: "ring-reveal",
      label: "Forever Engaged",
      eyebrow: "CHAPTER 07",
      caption: "Ryan & Seerat · Oct 20, 2026",
      image: "scene-7-rings.webp",
      durationMs: 5200,
      motion: "ring-focus",
      hasRingGlint: true,
    },
  ],
};
