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

export interface WeatherSummary {
  temp: string;
  condition: string;
  forecast: string;
  icon: string;
}

export interface PackingItem {
  id: string;
  item: string;
  checked: boolean;
  category: string;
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
  weatherSummary: WeatherSummary;
  packingChecklist: PackingItem[];
  createdAt?: string;
  updatedAt?: string;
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
  createdAt?: string;
}

export interface GenerateItineraryRequest {
  destination: string;
  days?: number;
  budgetTier?: 'Budget' | 'Mid-range' | 'Luxury';
  companions?: string;
  interests?: string[];
  travelStyle?: string;
  pace?: 'Relaxed' | 'Balanced' | 'Fast-paced';
}
