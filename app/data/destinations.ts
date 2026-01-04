export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  interests: string[];
  funFacts: string[];
  bestMonths: string[];
  budgetRange: {
    low: number;
    mid: number;
    high: number;
  };
  crowdLevel: 'Low' | 'Medium' | 'High';
  conservationScore: number;
  safetyScore: number;
  tradeOffs: string[];
  accessRoutes: Array<{
    from: string;
    mode: string;
    duration: string;
    note: string;
  }>;
  imageUrl: string;
}

export const destinations: Destination[] = [
  {
    id: 'masai-mara',
    name: 'Masai Mara',
    country: 'Kenya',
    region: 'Southwest Kenya',
    interests: ['Safari', 'Culture', 'Hiking'],
    funFacts: [
      'Home to the Great Migration (July-October)',
      'Over 95 species of mammals and 570 bird species',
      'Named after the Maasai people and the Mara River',
      'Lions are so common they\'re called "the pride of the Mara"'
    ],
    bestMonths: ['July', 'August', 'September', 'October', 'January', 'February'],
    budgetRange: { low: 150, mid: 350, high: 800 },
    crowdLevel: 'High',
    conservationScore: 9,
    safetyScore: 8,
    tradeOffs: [
      'Very crowded during migration season',
      'Premium pricing compared to other parks',
      'Dusty roads during dry season',
      'Limited budget accommodation options'
    ],
    accessRoutes: [
      {
        from: 'Nairobi',
        mode: 'Flight',
        duration: '45 minutes',
        note: 'Daily flights to multiple airstrips'
      },
      {
        from: 'Nairobi',
        mode: 'Road',
        duration: '5-6 hours',
        note: 'Scenic drive, road conditions vary'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80'
  },
  {
    id: 'zanzibar',
    name: 'Zanzibar',
    country: 'Tanzania',
    region: 'Indian Ocean Coast',
    interests: ['Beach', 'Culture', 'Diving'],
    funFacts: [
      'Stone Town is a UNESCO World Heritage Site',
      'Once the world\'s largest clove producer',
      'Home to rare red colobus monkeys',
      'Swahili culture blends African, Arab, and Indian influences'
    ],
    bestMonths: ['June', 'July', 'August', 'September', 'October', 'December', 'January', 'February'],
    budgetRange: { low: 40, mid: 120, high: 400 },
    crowdLevel: 'Medium',
    conservationScore: 7,
    safetyScore: 9,
    tradeOffs: [
      'Seaweed farming affects some beaches',
      'Rainy season (March-May) limits activities',
      'Stone Town can be very hot and humid',
      'Some beaches have strong tides'
    ],
    accessRoutes: [
      {
        from: 'Dar es Salaam',
        mode: 'Flight',
        duration: '20 minutes',
        note: 'Multiple daily flights'
      },
      {
        from: 'Dar es Salaam',
        mode: 'Ferry',
        duration: '2 hours',
        note: 'Affordable but can be rough in bad weather'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80'
  },
  {
    id: 'bwindi',
    name: 'Bwindi Impenetrable Forest',
    country: 'Uganda',
    region: 'Southwest Uganda',
    interests: ['Primates', 'Hiking', 'Culture'],
    funFacts: [
      'Home to half of the world\'s mountain gorillas',
      'Over 350 bird species, 23 endemic to the region',
      'Ancient rainforest over 25,000 years old',
      'Gorilla permits cost $700 but fund conservation'
    ],
    bestMonths: ['June', 'July', 'August', 'September', 'December', 'January', 'February'],
    budgetRange: { low: 800, mid: 1200, high: 2500 },
    crowdLevel: 'Low',
    conservationScore: 10,
    safetyScore: 8,
    tradeOffs: [
      'Expensive gorilla permits',
      'Physically demanding treks',
      'Remote location requires time to reach',
      'Weather can be unpredictable'
    ],
    accessRoutes: [
      {
        from: 'Entebbe',
        mode: 'Flight',
        duration: '1.5 hours',
        note: 'Fly to Kihihi or Kisoro airstrips'
      },
      {
        from: 'Kampala',
        mode: 'Road',
        duration: '8-10 hours',
        note: 'Long but scenic drive through highlands'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80'
  },
  {
    id: 'serengeti',
    name: 'Serengeti National Park',
    country: 'Tanzania',
    region: 'Northern Tanzania',
    interests: ['Safari', 'Hiking'],
    funFacts: [
      'Name means "endless plains" in Maasai',
      'Hosts 1.5 million wildebeest during migration',
      'Oldest national park in Tanzania (1951)',
      'Big Five all present in healthy numbers'
    ],
    bestMonths: ['June', 'July', 'August', 'September', 'October', 'January', 'February'],
    budgetRange: { low: 200, mid: 400, high: 1000 },
    crowdLevel: 'High',
    conservationScore: 9,
    safetyScore: 8,
    tradeOffs: [
      'Expensive park fees',
      'Very crowded during peak migration',
      'Long distances between sightings',
      'Limited mobile network coverage'
    ],
    accessRoutes: [
      {
        from: 'Arusha',
        mode: 'Flight',
        duration: '1 hour',
        note: 'Multiple airstrips across the park'
      },
      {
        from: 'Arusha',
        mode: 'Road',
        duration: '7-8 hours',
        note: 'Via Ngorongoro Conservation Area'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80'
  },
  {
    id: 'lake-victoria',
    name: 'Lake Victoria',
    country: 'Uganda/Kenya/Tanzania',
    region: 'East Africa',
    interests: ['Beach', 'Culture', 'Fishing'],
    funFacts: [
      'Africa\'s largest lake by area',
      'Shared by three countries',
      'Over 200 fish species, many endemic',
      'Source of the White Nile'
    ],
    bestMonths: ['June', 'July', 'August', 'September', 'December', 'January', 'February'],
    budgetRange: { low: 30, mid: 80, high: 200 },
    crowdLevel: 'Low',
    conservationScore: 6,
    safetyScore: 7,
    tradeOffs: [
      'Water quality concerns in some areas',
      'Bilharzia risk in certain zones',
      'Less developed tourism infrastructure',
      'Limited luxury accommodation'
    ],
    accessRoutes: [
      {
        from: 'Kampala',
        mode: 'Road',
        duration: '2-3 hours',
        note: 'Easy access to Entebbe and Jinja shores'
      },
      {
        from: 'Kisumu',
        mode: 'Road',
        duration: '30 minutes',
        note: 'Direct access from Kisumu city'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800&q=80'
  },
  {
    id: 'mount-kilimanjaro',
    name: 'Mount Kilimanjaro',
    country: 'Tanzania',
    region: 'Northern Tanzania',
    interests: ['Hiking', 'Adventure'],
    funFacts: [
      'Africa\'s highest peak at 5,895m',
      'Can be climbed without technical gear',
      'Five distinct climate zones from base to summit',
      'Glaciers are rapidly retreating due to climate change'
    ],
    bestMonths: ['January', 'February', 'June', 'July', 'August', 'September', 'October'],
    budgetRange: { low: 1200, mid: 2000, high: 4000 },
    crowdLevel: 'Medium',
    conservationScore: 8,
    safetyScore: 7,
    tradeOffs: [
      'Expensive climbing fees and guides required',
      'Altitude sickness is common',
      'Success rate only 65% on popular routes',
      'Physically and mentally demanding'
    ],
    accessRoutes: [
      {
        from: 'Kilimanjaro Airport',
        mode: 'Road',
        duration: '1 hour',
        note: 'To Moshi or Marangu gate'
      },
      {
        from: 'Arusha',
        mode: 'Road',
        duration: '1.5 hours',
        note: 'Most climbers base in Moshi'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?w=800&q=80'
  },
  {
    id: 'diani-beach',
    name: 'Diani Beach',
    country: 'Kenya',
    region: 'South Coast',
    interests: ['Beach', 'Diving', 'Relaxation'],
    funFacts: [
      'Consistently rated Africa\'s leading beach',
      'White sand stretches for 17km',
      'Colobus monkeys often visit beach resorts',
      'Excellent kitesurfing conditions year-round'
    ],
    bestMonths: ['July', 'August', 'September', 'October', 'January', 'February', 'March'],
    budgetRange: { low: 50, mid: 150, high: 500 },
    crowdLevel: 'Medium',
    conservationScore: 7,
    safetyScore: 9,
    tradeOffs: [
      'Can get crowded during peak season',
      'Some beach vendors can be persistent',
      'Seaweed during certain months',
      'Limited cultural attractions nearby'
    ],
    accessRoutes: [
      {
        from: 'Mombasa',
        mode: 'Road',
        duration: '1.5 hours',
        note: 'Via Likoni Ferry or bridge'
      },
      {
        from: 'Nairobi',
        mode: 'Flight',
        duration: '1 hour',
        note: 'Fly to Ukunda airstrip'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80'
  },
  {
    id: 'queen-elizabeth',
    name: 'Queen Elizabeth National Park',
    country: 'Uganda',
    region: 'Western Uganda',
    interests: ['Safari', 'Primates', 'Boat Safari'],
    funFacts: [
      'Tree-climbing lions in Ishasha sector',
      'Over 600 bird species recorded',
      'Kazinga Channel connects two lakes',
      'Chimpanzee tracking in Kyambura Gorge'
    ],
    bestMonths: ['June', 'July', 'August', 'September', 'December', 'January', 'February'],
    budgetRange: { low: 100, mid: 250, high: 600 },
    crowdLevel: 'Low',
    conservationScore: 8,
    safetyScore: 8,
    tradeOffs: [
      'Tree-climbing lions not guaranteed sightings',
      'Remote location requires planning',
      'Some areas affected by fishing communities',
      'Rainy season roads can be challenging'
    ],
    accessRoutes: [
      {
        from: 'Entebbe',
        mode: 'Flight',
        duration: '1 hour',
        note: 'Charter flights to Mweya or Kasese'
      },
      {
        from: 'Kampala',
        mode: 'Road',
        duration: '6-7 hours',
        note: 'Via Fort Portal or Mbarara'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80'
  }
];
