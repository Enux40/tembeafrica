export interface ItineraryBlock {
  day: string;
  region: string;
  activities: string[];
  accommodation: string;
  transport: string;
}

export interface ItineraryTemplate {
  travelerType: string;
  days: number;
  interests: string[];
  blocks: ItineraryBlock[];
  realismNotes: string[];
}

export const itineraryTemplates: ItineraryTemplate[] = [
  {
    travelerType: "solo",
    days: 7,
    interests: ["Safari", "Culture"],
    blocks: [
      {
        day: "Days 1-2",
        region: "Nairobi",
        activities: ["Arrive and acclimatize", "Visit Giraffe Centre", "Explore local markets"],
        accommodation: "Mid-range hotel in Nairobi",
        transport: "Airport transfer",
      },
      {
        day: "Days 3-5",
        region: "Masai Mara",
        activities: ["Morning and evening game drives", "Visit Maasai village", "Sundowner in the savanna"],
        accommodation: "Tented camp",
        transport: "Shared safari vehicle",
      },
      {
        day: "Days 6-7",
        region: "Nairobi",
        activities: ["Return to Nairobi", "Visit National Museum", "Departure"],
        accommodation: "Day room if needed",
        transport: "Shared shuttle",
      },
    ],
    realismNotes: [
      "Budget $1,500-2,500 total",
      "Book Masai Mara accommodation 3+ months ahead",
      "Solo travelers often join group safaris",
      "Consider travel insurance",
    ],
  },
];
