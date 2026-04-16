import express from 'express';
import { getRidePlan } from '../controllers/rideController.js';

const router = express.Router();

// GET /api/ride/plan?from=Hyderabad&to=Bangalore
router.get('/plan', getRidePlan);

export default router;