import { TripItinerary, SavedTrip } from '../types/index.js';

export const INITIAL_ITINERARIES: Record<string, TripItinerary> = {
  'kyoto-5-day-autumn': {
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
          }
        ]
      },
      {
        dayNumber: 2,
        title: 'Fushimi Inari Torii & Gion Historic Lanterns',
        date: 'Oct 15',
        activities: [
          {
            id: 'a3',
            time: '08:00 AM',
            title: 'Fushimi Inari Taisha Mount Summit Hike',
            category: 'Sightseeing',
            description: 'Hike through 10,000 vermilion Torii gates climbing Mount Inari. Stop at Yotsutsuji intersection for city panoramas.',
            location: 'Fushimi Ward',
            estimatedCost: 'Free',
            duration: '2.5 hours',
            icon: 'hiking'
          }
        ]
      }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
};

export const INITIAL_SAVED_TRIPS: SavedTrip[] = [
  {
    id: 'kyoto-autumn-2026',
    title: 'Kyoto Autumn Serenity',
    destination: 'Kyoto, Japan',
    dates: 'Oct 14 - Oct 19, 2026',
    durationDays: 5,
    status: 'Upcoming',
    isFavorite: true,
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    progressPercentage: 85,
    createdAt: new Date().toISOString()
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
    progressPercentage: 40,
    createdAt: new Date().toISOString()
  }
];

class DataStore {
  private itineraries: Map<string, TripItinerary> = new Map();
  private savedTrips: Map<string, SavedTrip> = new Map();

  constructor() {
    Object.entries(INITIAL_ITINERARIES).forEach(([id, it]) => {
      this.itineraries.set(id, it);
    });
    INITIAL_SAVED_TRIPS.forEach((trip) => {
      this.savedTrips.set(trip.id, trip);
    });
  }

  // Itinerary methods
  public getItinerary(id: string): TripItinerary | undefined {
    return this.itineraries.get(id);
  }

  public saveItinerary(itinerary: TripItinerary): TripItinerary {
    const updated = {
      ...itinerary,
      updatedAt: new Date().toISOString()
    };
    this.itineraries.set(itinerary.id, updated);
    return updated;
  }

  // Saved Trip methods
  public getSavedTrips(filter?: { status?: string; favorite?: boolean }): SavedTrip[] {
    let trips = Array.from(this.savedTrips.values());
    if (filter?.status) {
      trips = trips.filter((t) => t.status.toLowerCase() === filter.status?.toLowerCase());
    }
    if (filter?.favorite !== undefined) {
      trips = trips.filter((t) => t.isFavorite === filter.favorite);
    }
    return trips;
  }

  public createSavedTrip(trip: Omit<SavedTrip, 'id'> & { id?: string }): SavedTrip {
    const id = trip.id || `trip-${Date.now()}`;
    const newTrip: SavedTrip = {
      ...trip,
      id,
      createdAt: new Date().toISOString()
    };
    this.savedTrips.set(id, newTrip);
    return newTrip;
  }
}

export const store = new DataStore();
