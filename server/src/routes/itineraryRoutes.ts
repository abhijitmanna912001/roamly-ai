import { Router } from 'express';
import { generateItinerary, updateItinerary, getItineraryById } from '../controllers/itineraryController.js';

const router = Router();

router.post('/generate', generateItinerary);
router.get('/:id', getItineraryById);
router.put('/:id', updateItinerary);

export default router;
