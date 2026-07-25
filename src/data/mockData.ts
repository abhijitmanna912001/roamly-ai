export interface Destination {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  country: string;
  category: 'Beach' | 'Mountain' | 'Cultural' | 'Wellness' | 'Luxury' | 'Foodie';
  rating: number;
  reviewsCount: number;
  pricePerDay: number;
  imageUrl: string;
  isTrending?: boolean;
  featured?: boolean;
  tags: string[];
}

export interface Activity {
  id: string;
  time: string;
  title: string;
  category: 'Sightseeing' | 'Dining' | 'Culture' | 'Relaxation' | 'Transport' | 'Shopping';
  description: string;
  location: string;
  estimatedCost: string;
  duration: string;
  aiTip?: string;
  icon: string;
}

export interface DayItinerary {
  dayNumber: number;
  title: string;
  date: string;
  activities: Activity[];
}

export interface TripItinerary {
  id: string;
  title: string;
  destination: string;
  country: string;
  durationDays: number;
  dates: string;
  coverImage: string;
  vibe: string;
  budgetTier: 'Budget' | 'Mid-range' | 'Luxury';
  companions: string;
  days: DayItinerary[];
  totalBudgetEstimate: string;
  weatherSummary: {
    temp: string;
    condition: string;
    forecast: string;
    icon: string;
  };
  packingChecklist: { id: string; item: string; checked: boolean; category: string }[];
}

export interface SavedTrip {
  id: string;
  title: string;
  destination: string;
  dates: string;
  durationDays: number;
  status: 'Upcoming' | 'Draft' | 'Completed';
  isFavorite: boolean;
  coverImage: string;
  progressPercentage: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  category: 'Trip' | 'Offer' | 'System';
  isUnread: boolean;
  actionUrl?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  tier: 'Quiet Intelligence Pro' | 'Free';
  stats: {
    tripsPlanned: number;
    countriesVisited: number;
    aiTokensUsed: string;
    favoriteSpots: number;
  };
  preferences: {
    homeAirport: string;
    travelStyle: string;
    dietary: string[];
    preferredAirlines: string[];
  };
}

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: 'santorini-greece',
    title: 'Santorini, Greece',
    subtitle: 'Minimalist luxury meets ancient caldera views.',
    location: 'Cyclades Islands',
    country: 'Greece',
    category: 'Luxury',
    rating: 4.9,
    reviewsCount: 1420,
    pricePerDay: 350,
    imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    isTrending: true,
    featured: true,
    tags: ['Caldera', 'Sunset', 'Wine Tasting', 'Luxury']
  },
  {
    id: 'kyoto-japan',
    title: 'Kyoto, Japan',
    subtitle: 'Serene bamboo groves and timeless Zen temples.',
    location: 'Kansai Region',
    country: 'Japan',
    category: 'Cultural',
    rating: 4.95,
    reviewsCount: 2310,
    pricePerDay: 220,
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    isTrending: true,
    featured: true,
    tags: ['Temples', 'Tea Ceremony', 'Geisha District', 'Cherry Blossom']
  },
  {
    id: 'amalfi-italy',
    title: 'Amalfi Coast, Italy',
    subtitle: 'Dramatic cliffside villages overlooking turquoise seas.',
    location: 'Campania',
    country: 'Italy',
    category: 'Luxury',
    rating: 4.88,
    reviewsCount: 980,
    pricePerDay: 400,
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    isTrending: false,
    featured: true,
    tags: ['Coastal', 'Seafood', 'Limoncello', 'Scenic Views']
  },
  {
    id: 'swiss-alps',
    title: 'Zermatt, Switzerland',
    subtitle: 'High-alpine grandeur framed by the iconic Matterhorn.',
    location: 'Valais Canton',
    country: 'Switzerland',
    category: 'Mountain',
    rating: 4.92,
    reviewsCount: 1150,
    pricePerDay: 480,
    imageUrl: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    isTrending: true,
    featured: false,
    tags: ['Skiing', 'Glacier', 'Alpine Hiking', 'Luxury Chalets']
  },
  {
    id: 'bali-indonesia',
    title: 'Ubud, Bali',
    subtitle: 'Spiritual wellness amidst emerald rice terraces.',
    location: 'Bali',
    country: 'Indonesia',
    category: 'Wellness',
    rating: 4.85,
    reviewsCount: 3100,
    pricePerDay: 130,
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    isTrending: false,
    featured: false,
    tags: ['Yoga', 'Rice Terraces', 'Spa', 'Vegan Food']
  },
  {
    id: 'patagonia-chile',
    title: 'Torres del Paine, Chile',
    subtitle: 'Untamed wilderness at the southern edge of the world.',
    location: 'Patagonia',
    country: 'Chile',
    category: 'Mountain',
    rating: 4.96,
    reviewsCount: 640,
    pricePerDay: 290,
    imageUrl: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1200&q=80',
    isTrending: false,
    featured: false,
    tags: ['Trekking', 'Glaciers', 'Wildlife', 'Adventure']
  }
];

export const KYOTO_ITINERARY: TripItinerary = {
  id: 'kyoto-5-day-autumn',
  title: 'Your Kyoto Itinerary',
  destination: 'Kyoto',
  country: 'Japan',
  durationDays: 5,
  dates: 'Oct 14 - Oct 19, 2026',
  coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80',
  vibe: 'Serene & Cultural Exploration',
  budgetTier: 'Mid-range',
  companions: 'Couple',
  totalBudgetEstimate: '$2,150 total (excl. flights)',
  weatherSummary: {
    temp: '18°C / 64°F',
    condition: 'Partly Cloudy',
    forecast: 'Mild crisp autumn weather, light sweater required.',
    icon: 'partly_cloudy_day'
  },
  packingChecklist: [
    { id: '1', item: 'Slip-on shoes for temple visits', checked: true, category: 'Footwear' },
    { id: '2', item: 'Japan Rail Pass / Suica Card', checked: true, category: 'Documents' },
    { id: '3', item: 'Compact umbrella or rain shell', checked: false, category: 'Clothing' },
    { id: '4', item: 'Power bank & Type A adapter', checked: true, category: 'Electronics' },
    { id: '5', item: 'Pocket Wi-Fi / e-SIM activation', checked: false, category: 'Tech' },
  ],
  days: [
    {
      dayNumber: 1,
      title: 'Arashiyama Bamboo & River Walk',
      date: 'Oct 14',
      activities: [
        {
          id: 'a1',
          time: '07:30 AM',
          title: 'Early Morning Bamboo Grove Walk',
          category: 'Sightseeing',
          description: 'Beat the crowds by visiting the iconic Arashiyama Bamboo Path at dawn when sunlight filters through towering stalks.',
          location: 'Arashiyama, Ukyo Ward',
          estimatedCost: 'Free',
          duration: '1.5 hours',
          aiTip: 'Arrive before 08:00 AM to enjoy total tranquility and soft golden photo lighting.',
          icon: 'forest'
        },
        {
          id: 'a2',
          time: '09:30 AM',
          title: 'Tenryu-ji Temple & Zen Garden',
          category: 'Culture',
          description: 'Explore the UNESCO World Heritage site known for its 14th-century landscape garden reflecting Mount Ogura.',
          location: 'Tenryu-ji Temple',
          estimatedCost: '¥500 (~$3.50)',
          duration: '1.5 hours',
          aiTip: 'Sit on the main hall verandas for a contemplative view of the Sogenchi pond.',
          icon: 'temple_buddhist'
        },
        {
          id: 'a3',
          time: '12:30 PM',
          title: 'Shojin Ryori (Buddhist Vegan Lunch) at Shigetsu',
          category: 'Dining',
          description: 'Savor traditional temple cuisine prepared with seasonal mountain vegetables and house-made tofu inside Tenryu-ji grounds.',
          location: 'Shigetsu Temple Restaurant',
          estimatedCost: '¥3,800 (~$26)',
          duration: '1 hour',
          aiTip: 'Reservations recommended 2 days prior. Exceptional matcha pudding dessert.',
          icon: 'restaurant'
        },
        {
          id: 'a4',
          time: '03:00 PM',
          title: 'Katsura River Boat Cruise or Monkey Park Trek',
          category: 'Relaxation',
          description: 'Take a relaxed flat-bottomed boat along the Hozu River, framing colorful autumn maple mountain slopes.',
          location: 'Togetsukyo Bridge Pier',
          estimatedCost: '¥1,500 (~$10)',
          duration: '2 hours',
          icon: 'sailing'
        }
      ]
    },
    {
      dayNumber: 2,
      title: 'Fushimi Inari Torii & Gion Historic Lanterns',
      date: 'Oct 15',
      activities: [
        {
          id: 'a5',
          time: '08:00 AM',
          title: 'Fushimi Inari Taisha Mount Summit Hike',
          category: 'Sightseeing',
          description: 'Hike through 10,000 vermilion Torii gates climbing Mount Inari. Stop at Yotsutsuji intersection for city panoramas.',
          location: 'Fushimi Ward',
          estimatedCost: 'Free',
          duration: '2.5 hours',
          aiTip: 'Most tourists stop at the halfway loop. Proceed to the upper summit loop for quiet fox shrines.',
          icon: 'hiking'
        },
        {
          id: 'a6',
          time: '01:00 PM',
          title: 'Nishiki Food Market Tasting Crawl',
          category: 'Dining',
          description: 'Sample skewers of grilled unagi, matcha soft serve, tamagoyaki, and octopus appetizers along Kyoto’s Kitchen corridor.',
          location: 'Nishiki Market, Nakagyo Ward',
          estimatedCost: '¥2,500 (~$17)',
          duration: '2 hours',
          icon: 'storefront'
        },
        {
          id: 'a7',
          time: '06:00 PM',
          title: 'Evening Gion & Pontocho Alley Stroll',
          category: 'Culture',
          description: 'Walk past preserved wooden machiya townhouses along the Kamogawa river lantern-lit streets.',
          location: 'Gion District',
          estimatedCost: 'Free',
          duration: '2 hours',
          aiTip: 'Respect private alleyways marked with non-photography signage.',
          icon: 'nightlife'
        }
      ]
    },
    {
      dayNumber: 3,
      title: 'Golden Pavilion & Higashiyama Heritage',
      date: 'Oct 16',
      activities: [
        {
          id: 'a8',
          time: '09:00 AM',
          title: 'Kinkaku-ji (Golden Pavilion)',
          category: 'Sightseeing',
          description: 'Witness the top two floors completely covered in gold leaf glistening over the Mirror Pond.',
          location: 'Kita Ward',
          estimatedCost: '¥500 (~$3.50)',
          duration: '1 hour',
          icon: 'account_balance'
        },
        {
          id: 'a9',
          time: '02:00 PM',
          title: 'Kiyomizu-dera Wooden Stage & Otowa Waterfall',
          category: 'Culture',
          description: 'Stand on the massive wooden veranda built without nails, overlooking cherry and maple trees below.',
          location: 'Higashiyama Ward',
          estimatedCost: '¥400 (~$2.80)',
          duration: '2 hours',
          icon: 'temple_buddhist'
        }
      ]
    },
    {
      dayNumber: 4,
      title: 'Tea Master Ceremony & Zen Rock Gardens',
      date: 'Oct 17',
      activities: [
        {
          id: 'a10',
          time: '10:00 AM',
          title: 'Private Uji Matcha Ceremony in Camellia House',
          category: 'Culture',
          description: 'Learn the ritual art of whisking Ceremonial grade matcha paired with wagashi sweets.',
          location: 'Ninenzaka Lane',
          estimatedCost: '¥4,500 (~$30)',
          duration: '1.5 hours',
          icon: 'local_cafe'
        }
      ]
    },
    {
      dayNumber: 5,
      title: 'Philosopher’s Path & Farewell Feast',
      date: 'Oct 18',
      activities: [
        {
          id: 'a11',
          time: '10:00 AM',
          title: 'Philosopher’s Path Stone Canal Walk',
          category: 'Relaxation',
          description: 'Stroll the peaceful stone trail along a canal lined with cherry trees and cozy artisan craft shops.',
          location: 'Sakyo Ward',
          estimatedCost: 'Free',
          duration: '2 hours',
          icon: 'nature_people'
        },
        {
          id: 'a12',
          time: '07:00 PM',
          title: 'Kaiseki Multi-Course Dinner at Gion Karyo',
          category: 'Dining',
          description: 'Celebrate the final evening with a 10-course seasonal Kaiseki dining experience.',
          location: 'Gion South',
          estimatedCost: '¥14,000 (~$95)',
          duration: '2.5 hours',
          icon: 'flatware'
        }
      ]
    }
  ]
};

export const SAVED_TRIPS: SavedTrip[] = [
  {
    id: 'kyoto-autumn-2026',
    title: 'Kyoto Autumn Serenity',
    destination: 'Kyoto, Japan',
    dates: 'Oct 14 - Oct 19, 2026',
    durationDays: 5,
    status: 'Upcoming',
    isFavorite: true,
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    progressPercentage: 85
  },
  {
    id: 'amalfi-summer-2027',
    title: 'Amalfi Coast Sunshine',
    destination: 'Positano & Ravello, Italy',
    dates: 'Jun 05 - Jun 12, 2027',
    durationDays: 7,
    status: 'Draft',
    isFavorite: true,
    coverImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    progressPercentage: 40
  },
  {
    id: 'swiss-alps-ski',
    title: 'Zermatt Winter Escape',
    destination: 'Zermatt, Switzerland',
    dates: 'Dec 10 - Dec 16, 2025',
    durationDays: 6,
    status: 'Completed',
    isFavorite: false,
    coverImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    progressPercentage: 100
  },
  {
    id: 'bali-wellness',
    title: 'Ubud Mindful Sanctuary',
    destination: 'Ubud, Bali',
    dates: 'Feb 01 - Feb 08, 2026',
    durationDays: 7,
    status: 'Completed',
    isFavorite: false,
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    progressPercentage: 100
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Flight Price Alert',
    message: 'Roundtrip Tokyo/Kyoto flights dropped by 18% for your October travel dates!',
    timestamp: '10 mins ago',
    category: 'Offer',
    isUnread: true
  },
  {
    id: 'n2',
    title: 'AI Itinerary Generated',
    message: 'Your custom 5-Day Kyoto Autumn trip plan is ready for review.',
    timestamp: '2 hours ago',
    category: 'Trip',
    isUnread: true,
    actionUrl: '/itinerary'
  },
  {
    id: 'n3',
    title: 'Autumn Leaf Forecast Updated',
    message: 'Peak maple foliage in Arashiyama is projected for Oct 15-22.',
    timestamp: '1 day ago',
    category: 'Trip',
    isUnread: false
  },
  {
    id: 'n4',
    title: 'System Security Update',
    message: 'Quiet Intelligence Pro account authentication tokens refreshed.',
    timestamp: '3 days ago',
    category: 'System',
    isUnread: false
  }
];

export const MOCK_USER_PROFILE: UserProfile = {
  name: 'Alexandre Mercer',
  email: 'alex.mercer@quietintelligence.ai',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  tier: 'Quiet Intelligence Pro',
  stats: {
    tripsPlanned: 14,
    countriesVisited: 28,
    aiTokensUsed: '142K',
    favoriteSpots: 64
  },
  preferences: {
    homeAirport: 'SFO - San Francisco International',
    travelStyle: 'Minimalist Luxury & Cultural Immersion',
    dietary: ['Vegetarian Friendly', 'Gluten Conscious'],
    preferredAirlines: ['All Nippon Airways (ANA)', 'Singapore Airlines', 'Swiss International']
  }
};

export const CHAT_PROMPTS = [
  'Recommend a quiet, authentic cafe in Gion',
  'Is 5 days enough for Kyoto & Nara combined?',
  'Find budget-friendly Michelin recommended sushi near Kyoto Station',
  'What is the best etiquette when visiting a Shinto shrine?'
];
