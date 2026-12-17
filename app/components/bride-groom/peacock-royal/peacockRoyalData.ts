export type PeacockSceneKind =
  | "peacock-doors"
  | "ganesh-jhula"
  | "couple-card"
  | "haldi"
  | "mehndi"
  | "wedding-arch"
  | "sunset-varmala"
  | "reception"
  | "baraat"
  | "blessings-rsvp";

export interface PeacockSceneItem {
  id: string;
  kind: PeacockSceneKind;
  label: string;
  durationMs: number;
}

export interface PeacockRoyalConfig {
  assetBase: string;
  coupleCard: {
    blessingsLine1: string;
    blessingsLine2: string;
    groomName: string;
    groomRelation: string;
    groomParentsLine1: string;
    groomParentsLine2: string;
    brideName: string;
    brideRelation: string;
    brideParentsLine1: string;
    brideParentsLine2: string;
    dateLabel: string;
    weddingDate: string;
  };
  haldi: {
    title: string;
    subtitle: string;
    date: string;
    venue: string;
  };
  mehndi: {
    title: string;
    date: string;
    venue: string;
  };
  wedding: {
    title: string;
    togetherLead: string;
    groomName: string;
    brideName: string;
    inviteVerse: string[];
    date: string;
    time: string;
    venueLabel: string;
    venueName: string;
    venueAddressLine1: string;
    venueAddressLine2: string;
  };
  reception: {
    title: string;
    date: string;
    venueName: string;
    addressLine1: string;
    addressLine2: string;
  };
  baraat: {
    prefix: string;
    title: string;
    blessingsLine1: string;
    blessingsLine2: string;
    originLabel: string;
    destLabel: string;
    time: string;
    departureLine1: string;
    departureLine2: string;
  };
  blessings: {
    eldersLines: string[];
    chapterVerse: string[];
    regardsLabel: string;
    regardsName: string;
    addressHeading: string;
    addressLines: string[];
  };
  scenes: PeacockSceneItem[];
}

export const PEACOCK_ROYAL_DATA: PeacockRoyalConfig = {
  assetBase: "/templates/bride-groom-peacock",
  coupleCard: {
    blessingsLine1: "With The Blessings",
    blessingsLine2: "Of Their Families",
    groomName: "Abhishek Singh",
    groomRelation: "S/O",
    groomParentsLine1: "Late Mr. Jagdish Narayan Singh",
    groomParentsLine2: "& Mrs. Manju Singh",
    brideName: "Neelam Singh",
    brideRelation: "D/O",
    brideParentsLine1: "Mr. Ram Pratap Singh",
    brideParentsLine2: "& Mrs. Neeta Singh",
    dateLabel: "WEDDING DATE",
    weddingDate: "24th November 2026",
  },
  haldi: {
    title: "Haldi",
    subtitle: "CEREMONY",
    date: "22 November 2026",
    venue: "At Varanasi Home",
  },
  mehndi: {
    title: "Mehndi Ceremony",
    date: "22 November 2026",
    venue: "At Varanasi Home",
  },
  wedding: {
    title: "Wedding",
    togetherLead: "TOGETHER WITH THEIR FAMILIES",
    groomName: "Abhishek Singh",
    brideName: "Neelam Singh",
    inviteVerse: [
      "Request the honour of your presence",
      "as they exchange sacred vows of love",
      "and togetherness.",
    ],
    date: "24 November 2026",
    time: "11:00 AM",
    venueLabel: "Venue",
    venueName: "Gauri Palace",
    venueAddressLine1: "Deva Road, near Tata Motors,",
    venueAddressLine2: "Dhawa, Lucknow, Uttar Pradesh",
  },
  reception: {
    title: "Reception",
    date: "26 November 2026",
    venueName: "Tanishq Banquet Hall",
    addressLine1: "Chandra Chauraha, Hanuman Nagar,",
    addressLine2: "Asapur, Varanasi - 221007",
  },
  baraat: {
    prefix: "Shubh",
    title: "Baraat Yatra",
    blessingsLine1: "With The Blessings",
    blessingsLine2: "Of Our Families",
    originLabel: "Varanasi Home",
    destLabel: "Gauri Palace",
    time: "11:00 AM",
    departureLine1: "Departure from",
    departureLine2: "Varanasi Home",
  },
  blessings: {
    eldersLines: [
      "With The Blessings",
      "Of Elders",
      "And",
      "The Good Wishes",
      "Of Friends & Family",
    ],
    chapterVerse: [
      "We embark on a new chapter",
      "of love, trust, and",
      "togetherness.",
    ],
    regardsLabel: "With Regards",
    regardsName: "Akash Singh",
    addressHeading: "Home Address",
    addressLines: [
      "SA-3/3-44 M-2 Manju Niwas",
      "Paramhansh Colony, Chhotalalpur",
      "Pandeypur, Varanasi - 221002",
    ],
  },
  scenes: [
    { id: "doors", kind: "peacock-doors", label: "Royal Peacock Gates", durationMs: 4800 },
    { id: "ganesh", kind: "ganesh-jhula", label: "Ganesh Jhula Blessing", durationMs: 4400 },
    { id: "couple", kind: "couple-card", label: "Bride & Groom", durationMs: 6500 },
    { id: "haldi", kind: "haldi", label: "Haldi Ceremony", durationMs: 4800 },
    { id: "mehndi", kind: "mehndi", label: "Mehndi Ceremony", durationMs: 4800 },
    { id: "wedding", kind: "wedding-arch", label: "Wedding Ceremony", durationMs: 6000 },
    { id: "varmala", kind: "sunset-varmala", label: "Sunset Varmala", durationMs: 4400 },
    { id: "reception", kind: "reception", label: "Reception", durationMs: 5200 },
    { id: "baraat", kind: "baraat", label: "Shubh Baraat Yatra", durationMs: 5600 },
    { id: "blessings", kind: "blessings-rsvp", label: "Blessings & Address", durationMs: 5600 },
  ],
};
