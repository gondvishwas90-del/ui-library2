export type PichwaiSceneKind =
  | "swans-pond"
  | "couple-intro"
  | "sangeet"
  | "haldi"
  | "wedding-baraat"
  | "reception"
  | "rsvp";

export interface PichwaiSceneItem {
  id: string;
  kind: PichwaiSceneKind;
  label: string;
  durationMs: number;
}

export interface PichwaiPalaceConfig {
  assetBase: string;
  couple: {
    leadLines: string[];
    groomName: string;
    groomParents: string;
    brideName: string;
    brideParents: string;
  };
  sangeet: {
    title: string;
    date: string;
    time: string;
    dressCode: string;
    venueLines: string[];
  };
  haldi: {
    title: string;
    date: string;
    time: string;
    dressCode: string;
    venueLines: string[];
  };
  wedding: {
    title: string;
    date: string;
    time: string;
    dressCode: string;
    venueLines: string[];
  };
  reception: {
    title: string;
    date: string;
    time: string;
    venueLines: string[];
  };
  rsvp: {
    heading: string;
    host: string;
    city: string;
    phone: string;
  };
  scenes: PichwaiSceneItem[];
}

export const PICHWAI_PALACE_DATA: PichwaiPalaceConfig = {
  assetBase: "/templates/hero-pichwai-palace",
  couple: {
    leadLines: [
      "WE WOULD BE PLEASED TO HAVE THE HONOR OF",
      "YOUR GRACIOUS PRESENCE TO CELEBRATE",
      "THE WEDDING CELEBRATION OF OUR SON",
    ],
    groomName: "Shanskar",
    groomParents: "S/O MANSHI & MAYANK JAIN",
    brideName: "Shweta",
    brideParents: "D/O RANU & PANKAJ JAIN",
  },
  sangeet: {
    title: "Sangeet",
    date: "DEC | 03 | 2023",
    time: "07:00 PM ONWARDS",
    dressCode: "DRESS CODE: WESTERN INDIAN",
    venueLines: ["VENUE- ENTRANCE LAWN,", "R.CHANDRA’S PALACE"],
  },
  haldi: {
    title: "Haldi",
    date: "DEC | 04 | 2023",
    time: "11:00 AM ONWARDS",
    dressCode: "DRESS CODE: HUES OF YELLOW",
    venueLines: ["VENUE- POOL SIDE, R.CHANDRA’S PALACE"],
  },
  wedding: {
    title: "Wedding Ceremony",
    date: "DEC | 04 | 2023",
    time: "08:00 PM ONWARDS",
    dressCode: "DRESS CODE: TRADITIONAL INDIAN",
    venueLines: [
      "VENUE- MAIN LAWN , R.CHANDRA’S PALACE",
      "SIKAR ROAD, CHOMU, JAIPUR",
    ],
  },
  reception: {
    title: "Reception",
    date: "DEC | 08 | 2023",
    time: "08:00 PM ONWARDS",
    venueLines: [
      "VENUE- HOTEL DAMSON PLUM,SHAHEED PATH,",
      "SUSHANT GOLF CITY, LUCKNOW",
    ],
  },
  rsvp: {
    heading: "RSVP:",
    host: "MAYANK JAIN",
    city: "JAIPUR",
    phone: "+910000000000",
  },
  scenes: [
    { id: "swans", kind: "swans-pond", label: "Swans & Lotus Pond", durationMs: 4600 },
    { id: "couple", kind: "couple-intro", label: "Couple Introduction", durationMs: 5600 },
    { id: "sangeet", kind: "sangeet", label: "Sangeet Night", durationMs: 5200 },
    { id: "haldi", kind: "haldi", label: "Haldi Poolside", durationMs: 4800 },
    { id: "wedding", kind: "wedding-baraat", label: "Wedding & Baraat", durationMs: 6800 },
    { id: "reception", kind: "reception", label: "Reception", durationMs: 5000 },
    { id: "rsvp", kind: "rsvp", label: "RSVP", durationMs: 4600 },
  ],
};
