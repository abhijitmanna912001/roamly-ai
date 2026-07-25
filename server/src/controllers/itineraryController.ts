import { Request, Response } from 'express';
import { store } from '../data/store.js';
import { GenerateItineraryRequest, TripItinerary } from '../types/index.js';
import { generateItineraryFromGemini } from '../services/geminiService.js';

export const generateItinerary = async (req: Request<{}, {}, GenerateItineraryRequest>, res: Response) => {
  try {
    const itinerary = await generateItineraryFromGemini(req.body);
    store.saveItinerary(itinerary);

    return res.status(201).json({
      success: true,
      message: 'Itinerary generated successfully via Gemini AI',
      data: itinerary
    });
  } catch (error) {
    console.error('Error generating itinerary:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to generate itinerary'
    });
  }
};

export const updateItinerary = (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  const existing = store.getItinerary(id);

  const updatedData: TripItinerary = {
    ...(existing || {
      id,
      title: 'Updated Trip Itinerary',
      destination: 'Kyoto, Japan',
      country: 'Japan',
      durationDays: 5,
      dates: 'Oct 14 - Oct 19, 2026',
      coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80',
      vibe: 'Cultural Exploration',
      budgetTier: 'Mid-range',
      companions: 'Couple',
      days: [],
      totalBudgetEstimate: '$2,150',
      weatherSummary: { temp: '18°C', condition: 'Sunny', forecast: 'Clear', icon: 'wb_sunny' },
      packingChecklist: []
    }),
    ...req.body,
    id,
    updatedAt: new Date().toISOString()
  };

  const saved = store.saveItinerary(updatedData);

  return res.status(200).json({
    success: true,
    message: `Itinerary ${id} updated successfully`,
    data: saved
  });
};

export const getItineraryById = (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  const itinerary = store.getItinerary(id);

  if (!itinerary) {
    return res.status(404).json({
      success: false,
      message: `Itinerary with ID '${id}' not found`
    });
  }

  return res.status(200).json({
    success: true,
    data: itinerary
  });
};
