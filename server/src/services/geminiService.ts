import { GoogleGenAI } from '@google/genai';
import { GenerateItineraryRequest, TripItinerary } from '../types/index.js';

export async function generateItineraryFromGemini(params: GenerateItineraryRequest): Promise<TripItinerary> {
  const apiKey = process.env.GEMINI_API_KEY;
  const {
    destination = 'Kyoto, Japan',
    days = 5,
    budgetTier = 'Mid-range',
    companions = 'Couple',
    interests = ['Culture', 'Food'],
    travelStyle = 'Minimalist Luxury & Cultural Immersion',
    pace = 'Balanced'
  } = params;

  const durationDays = Number(days);
  const id = `itinerary-gemini-${Date.now()}`;

  if (!apiKey) {
    console.warn('⚠️ GEMINI_API_KEY is not set in environment. Utilizing intelligent fallback generator.');
    return generateFallbackItinerary(id, destination, durationDays, budgetTier, companions, interests, travelStyle, pace);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are Roamly AI's lead travel curator operating with "Quiet Intelligence".
Generate a highly detailed, realistic, bespoke ${durationDays}-day travel itinerary for "${destination}".

User Parameters:
- Destination: ${destination}
- Duration: ${durationDays} Days
- Budget Tier: ${budgetTier}
- Travel Companions: ${companions}
- Interests: ${interests.join(', ') || 'Local Highlights, Culture, Food'}
- Travel Style: ${travelStyle}
- Pace: ${pace}

Return ONLY a valid JSON object matching the following strict schema:
{
  "title": "A short elegant title for the trip (e.g. Your Kyoto Itinerary)",
  "destination": "${destination}",
  "country": "Country name",
  "durationDays": ${durationDays},
  "dates": "e.g. Oct 14 - Oct 19, 2026",
  "coverImage": "High-quality Unsplash image URL related to ${destination}",
  "vibe": "Short description of the vibe (e.g. Serene & Cultural Exploration)",
  "budgetTier": "${budgetTier}",
  "companions": "${companions}",
  "totalBudgetEstimate": "Estimated total cost in USD (e.g. $2,150 total)",
  "weatherSummary": {
    "temp": "e.g. 18°C / 64°F",
    "condition": "e.g. Partly Cloudy",
    "forecast": "Short weather advice line",
    "icon": "partly_cloudy_day or wb_sunny or cloud"
  },
  "packingChecklist": [
    { "id": "1", "item": "Packing item 1", "checked": true, "category": "Footwear" },
    { "id": "2", "item": "Packing item 2", "checked": false, "category": "Clothing" }
  ],
  "days": [
    {
      "dayNumber": 1,
      "title": "Day 1 theme title",
      "date": "e.g. Oct 14",
      "activities": [
        {
          "id": "act-1-1",
          "time": "08:30 AM",
          "title": "Activity Title",
          "category": "Sightseeing | Dining | Culture | Relaxation | Transport | Shopping",
          "description": "Detailed 2-sentence description",
          "location": "Exact landmark/place name",
          "estimatedCost": "Estimated cost (e.g. Free or $25)",
          "duration": "e.g. 2 hours",
          "aiTip": "Actionable local insight or timing pro-tip",
          "icon": "explore or restaurant or temple_buddhist or hiking or local_cafe"
        }
      ]
    }
  ]
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        responseMimeType: 'application/json',
        temperature: 0.7,
      },
      contents: prompt,
    });

    const responseText = response.text;
    if (responseText) {
      const parsedData = JSON.parse(responseText);
      return {
        ...parsedData,
        id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    }
  } catch (error) {
    console.error('❌ Error calling Gemini API:', error);
  }

  // Fallback if AI response failed or returned empty
  return generateFallbackItinerary(id, destination, durationDays, budgetTier, companions, interests, travelStyle, pace);
}

function generateFallbackItinerary(
  id: string,
  destination: string,
  durationDays: number,
  budgetTier: 'Budget' | 'Mid-range' | 'Luxury',
  companions: string,
  interests: string[],
  travelStyle: string,
  pace: string
): TripItinerary {
  const country = destination.includes(',') ? destination.split(',')[1].trim() : destination;
  return {
    id,
    title: `Your ${destination} Bespoke Journey`,
    destination,
    country,
    durationDays,
    dates: 'Oct 14 - Oct 19, 2026',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80',
    vibe: `${travelStyle} • ${pace} Pace`,
    budgetTier,
    companions,
    totalBudgetEstimate: `$${durationDays * 290} total (excl. flights)`,
    weatherSummary: {
      temp: '19°C / 66°F',
      condition: 'Partly Cloudy',
      forecast: 'Mild crisp autumn weather, light sweater required.',
      icon: 'partly_cloudy_day'
    },
    packingChecklist: [
      { id: '1', item: 'Comfortable walking shoes', checked: true, category: 'Footwear' },
      { id: '2', item: 'Transit pass / Suica card', checked: true, category: 'Documents' },
      { id: '3', item: 'Portable power bank', checked: false, category: 'Electronics' },
    ],
    days: Array.from({ length: durationDays }, (_, i) => ({
      dayNumber: i + 1,
      title: `Day ${i + 1}: ${destination} Curation`,
      date: `Oct ${14 + i}`,
      activities: [
        {
          id: `act-${i}-1`,
          time: '08:30 AM',
          title: `Morning Heritage & Landmark Walk`,
          category: 'Sightseeing',
          description: `Explore the iconic vistas and architecture of ${destination} during early golden hour.`,
          location: `${destination} Historic Center`,
          estimatedCost: 'Free',
          duration: '2 hours',
          aiTip: `Arrive before 09:00 AM for optimal lighting and minimal crowds.`,
          icon: 'temple_buddhist'
        },
        {
          id: `act-${i}-2`,
          time: '01:00 PM',
          title: `Curated Regional Dining Experience`,
          category: 'Dining',
          description: `Savor seasonal local delicacies featuring handcrafted ingredients.`,
          location: `${destination} Artisan Market`,
          estimatedCost: '$35',
          duration: '1.5 hours',
          aiTip: 'Try the house signature seasonal tea paired with local sweets.',
          icon: 'restaurant'
        }
      ]
    })),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}
