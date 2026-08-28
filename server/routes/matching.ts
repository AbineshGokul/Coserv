import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';
import { rankWorkers, calculateDistanceKm } from '../services/matchingEngine.js';

export const matchingRouter = Router();

// Smart Matching Recommendation Endpoint
matchingRouter.post('/recommend', (req: Request, res: Response) => {
  const {
    customerLat = 12.8594,
    customerLng = 80.1706,
    serviceCategoryId,
    providerType,
    maxBudget,
    isEmergency,
    isApartment,
    requiredSkill
  } = req.body;

  if (!serviceCategoryId) {
    return res.status(400).json({ error: 'serviceCategoryId is required' });
  }

  const allWorkers = db.getWorkers();
  const ranked = rankWorkers(allWorkers, {
    customerLat,
    customerLng,
    serviceCategoryId,
    providerType,
    maxBudget,
    isEmergency,
    isApartment,
    requiredSkill
  });

  res.json({
    recommendedWorkers: ranked.slice(0, 5),
    totalEvaluated: allWorkers.length,
    criteria: { customerLat, customerLng, serviceCategoryId, providerType, maxBudget, isEmergency, isApartment }
  });
});

// Compare Selected Workers (Section 5: Compare Before You Book)
matchingRouter.post('/compare', (req: Request, res: Response) => {
  const { workerIds = [], customerLat = 12.8594, customerLng = 80.1706 } = req.body;

  if (!Array.isArray(workerIds) || workerIds.length === 0) {
    return res.status(400).json({ error: 'workerIds array is required' });
  }

  const workers = workerIds
    .map(id => db.getWorkerById(id))
    .filter(Boolean)
    .map(w => ({
      ...w,
      distanceKm: calculateDistanceKm(customerLat, customerLng, w!.currentLatitude, w!.currentLongitude)
    }));

  res.json({ workers });
});
