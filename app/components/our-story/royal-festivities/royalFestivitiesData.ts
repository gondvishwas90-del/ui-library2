export interface FestivityEvent {
  id: string;
  eventNumber: number;
  emoji: string;
  title: string;
  note?: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
}

export interface RoyalFestivitiesConfig {
  kicker: string;
  heading: string;
  assetBase: string;
  events: FestivityEvent[];
}

export const ROYAL_FESTIVITIES_DATA: RoyalFestivitiesConfig = {
  kicker: "5 days of celebration",
  heading: "The Royal Festivities",
  assetBase: "/templates/royal-gateway/story",
  events: [
    {
      id: "haldi",
      eventNumber: 1,
      emoji: "🌼",
      title: "Haldi",
      note: "Family only",
      date: "27 Jan 2027",
      time: "10:00 AM",
      venue: "Sharma Residence",
      dressCode: "Yellow & Gold",
    },
    {
      id: "mehndi",
      eventNumber: 2,
      emoji: "🎨",
      title: "Mehndi",
      date: "28 Jan 2027",
      time: "4:00 PM",
      venue: "The Grand Lawns",
      dressCode: "Green & Gold",
    },
    {
      id: "sangeet",
      eventNumber: 3,
      emoji: "🎶",
      title: "Sangeet",
      date: "29 Jan 2027",
      time: "7:00 PM",
      venue: "The Grand Lawns",
      dressCode: "Festive Indo-Western",
    },
    {
      id: "wedding",
      eventNumber: 4,
      emoji: "💍",
      title: "Wedding",
      date: "30 Jan 2027",
      time: "7:00 PM",
      venue: "Shubh Vivah Banquet Hall",
      dressCode: "Traditional Formal",
    },
    {
      id: "reception",
      eventNumber: 5,
      emoji: "🥂",
      title: "Reception",
      date: "31 Jan 2027",
      time: "8:00 PM",
      venue: "Shubh Vivah Banquet Hall",
      dressCode: "Formal",
    },
  ],
};
