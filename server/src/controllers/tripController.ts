import { Request, Response } from 'express';
import { store } from '../data/store.js';
import { SavedTrip } from '../types/index.js';

export const saveTrip = (req: Request<{}, {}, Partial<SavedTrip>>, res: Response) => {
  const { title, destination, dates, durationDays, status, isFavorite, coverImage, progressPercentage } = req.body;

  if (!title || !destination) {
    return res.status(400).json({
      success: false,
      message: 'Title and destination are required parameters.'
    });
  }

  const createdTrip = store.createSavedTrip({
    title,
    destination,
    dates: dates || 'TBD 2026',
    durationDays: durationDays || 5,
    status: status || 'Upcoming',
    isFavorite: Boolean(isFavorite),
    coverImage: coverImage || 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    progressPercentage: progressPercentage || 50
  });

  return res.status(201).json({
    success: true,
    message: 'Trip saved successfully',
    data: createdTrip
  });
};

export const getSavedTrips = (req: Request, res: Response) => {
  const { status, favorite } = req.query;

  const isFav = favorite !== undefined ? favorite === 'true' : undefined;

  const trips = store.getSavedTrips({
    status: status as string | undefined,
    favorite: isFav
  });

  return res.status(200).json({
    success: true,
    count: trips.length,
    data: trips
  });
};
