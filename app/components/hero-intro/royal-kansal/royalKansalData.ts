export type KansalSceneKind =
  | "palace-gate"
  | "ganesha-courtyard"
  | "invitation-tablet"
  | "god-tikka"
  | "rsvp-tablet";

export interface RoyalKansalScene {
  id: string;
  kind: KansalSceneKind;
  label: string;
  caption?: string;
  durationMs: number;
}

export interface RoyalKansalConfig {
  assetBase: string;
  shlokaLine1: string;
  shlokaLine2: string;
  invitationLead: string;
  blessingsOf: string;
  eldersLine1: string;
  eldersLine2: string;
  requestLine1: string;
  requestLine2: string;
  groomName: string;
  groomParentsLine1: string;
  groomParentsLine2: string;
  wedsWord: string;
  brideName: string;
  brideParentsLine1: string;
  brideParentsLine2: string;
  tikkaTitle: string;
  tikkaDate: string;
  tikkaTime: string;
  tikkaVenueLine1: string;
  tikkaVenueLine2: string;
  rsvpHeading: string;
  rsvpFamily: string;
  rsvpContacts: string[];
  scenes: RoyalKansalScene[];
}

export const ROYAL_KANSAL_DATA: RoyalKansalConfig = {
  assetBase: "/templates/hero-royal-kansal",
  shlokaLine1: "|| वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ||",
  shlokaLine2: "|| निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ||",
  invitationLead: "Wedding Invitation With the",
  blessingsOf: "Blessings of",
  eldersLine1: "Lt. Shri Om Prakash Kansal",
  eldersLine2: "& Smt. Kasturi Devi",
  requestLine1: "Request the pleasure of your company",
  requestLine2: "at the wedding ceremony of their beloved",
  groomName: "Akash Kansal",
  groomParentsLine1: "(S/o Mr. Vinod Kansal &",
  groomParentsLine2: "Lt. Mrs. Shyam Lata)",
  wedsWord: "Weds",
  brideName: "Vaishali Singhla",
  brideParentsLine1: "(D/o Mr. Vijender Singhla &",
  brideParentsLine2: "Mrs. Suman Devi)",
  tikkaTitle: "God Tikka Ceremony",
  tikkaDate: "25th June 2026, Thursday",
  tikkaTime: "Timing:- 07:00 PM Onwards",
  tikkaVenueLine1: "Venue:- Rajwada-Uday Vilas,",
  tikkaVenueLine2: "Wazirpur Delhi.",
  rsvpHeading: "R.S.V.P.",
  rsvpFamily: "Kansal family",
  rsvpContacts: [
    "Vinod Kumar Kansal:- 7503713331",
    "Robin Kansal :- 9999593108",
  ],
  scenes: [
    {
      id: "gate",
      kind: "palace-gate",
      label: "The Palace Gates",
      caption: "Welcome with dhol & royal hospitality",
      durationMs: 4600,
    },
    {
      id: "ganesha",
      kind: "ganesha-courtyard",
      label: "Lord Ganesha Courtyard",
      caption: "Seek divine blessings at the lotus pavilion",
      durationMs: 4200,
    },
    {
      id: "tablet-invite",
      kind: "invitation-tablet",
      label: "The Wedding Invitation",
      durationMs: 6500,
    },
    {
      id: "tikka",
      kind: "god-tikka",
      label: "God Tikka Ceremony",
      durationMs: 5600,
    },
    {
      id: "rsvp",
      kind: "rsvp-tablet",
      label: "R.S.V.P.",
      durationMs: 5200,
    },
  ],
};
