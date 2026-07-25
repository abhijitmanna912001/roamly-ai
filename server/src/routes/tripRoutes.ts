import { Router } from 'express';
import { saveTrip, getSavedTrips } from '../controllers/tripController.js';

const router = Router();

router.post('/', saveTrip);
router.get('/', getSavedTrips);

export default router;
