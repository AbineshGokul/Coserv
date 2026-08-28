import { Router, Request, Response } from 'express';
import { diagnoseServiceNeed } from '../services/aiService.js';
import { db } from '../db/database.js';

export const aiRouter = Router();

// Diagnose service need from natural language
aiRouter.post('/diagnose', async (req: Request, res: Response) => {
  const { query } = req.body;
  if (!query || !query.trim()) {
    return res.status(400).json({ error: 'Query string is required' });
  }

  try {
    const diagnosis = await diagnoseServiceNeed(query.trim());
    res.json(diagnosis);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to diagnose problem', details: err.message });
  }
});

// Demand Forecasting & Heatmap Data (Section 20 & 23)
aiRouter.get('/demand-forecast', (req: Request, res: Response) => {
  const predictions = db.getDemandPredictions();
  const heatmapData = [
    { area: 'Ponmar', service: 'Plumbing', level: 'HIGH', score: 94, availableWorkers: 3, shortage: 3, coords: [12.8594, 80.1706] },
    { area: 'Ponmar', service: 'Electrical', level: 'HIGH', score: 88, availableWorkers: 2, shortage: 3, coords: [12.8594, 80.1706] },
    { area: 'Medavakkam', service: 'Plumbing', level: 'MEDIUM', score: 72, availableWorkers: 7, shortage: 1, coords: [12.9209, 80.1912] },
    { area: 'Tambaram', service: 'Home Cleaning', level: 'HIGH', score: 96, availableWorkers: 5, shortage: 5, coords: [12.9249, 80.1000] },
    { area: 'Sholinganallur', service: 'AC Repair', level: 'MEDIUM', score: 68, availableWorkers: 4, shortage: 1, coords: [12.9010, 80.2279] },
    { area: 'Velachery', service: 'Electrical', level: 'MEDIUM', score: 75, availableWorkers: 6, shortage: 2, coords: [12.9815, 80.2180] }
  ];

  res.json({
    predictions,
    heatmapData,
    peakHours: '06:00 PM - 09:00 PM',
    highDemandServices: ['Plumbing (+34%)', 'Electrical (+28%)', 'Deep Cleaning (+42%)'],
    modelConfidence: '92.4%',
    forecastWindow: 'Next 24 Hours'
  });
});

// Workforce Allocation Recommendations (Section 21)
aiRouter.get('/workforce-allocations', (req: Request, res: Response) => {
  const allocations = db.getWorkforceAllocations();
  res.json(allocations);
});

aiRouter.post('/workforce-allocations/:id/deploy', (req: Request, res: Response) => {
  const updated = db.deployWorkforce(req.params.id);
  if (!updated) {
    return res.status(404).json({ error: 'Allocation not found' });
  }
  res.json({
    success: true,
    message: `Deployed ${updated.recommendedWorkerCount} ${updated.serviceCategory} professionals to ${updated.targetLocation}.`,
    allocation: updated
  });
});
