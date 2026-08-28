import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';

export const workersRouter = Router();

// Get workers list with filters
workersRouter.get('/', (req: Request, res: Response) => {
  const { categoryId, providerType, maxBudget, search } = req.query;
  const workers = db.getWorkers({
    categoryId: categoryId as string,
    providerType: providerType as string,
    maxBudget: maxBudget ? Number(maxBudget) : undefined,
    search: search as string
  });
  res.json(workers);
});

// Get single worker profile
workersRouter.get('/:id', (req: Request, res: Response) => {
  const worker = db.getWorkerById(req.params.id);
  if (!worker) {
    return res.status(404).json({ error: 'Worker not found' });
  }
  const reviews = db.getReviews(worker.id);
  res.json({
    ...worker,
    reviews
  });
});

// Toggle worker status (online/offline, available/busy)
workersRouter.post('/:id/status', (req: Request, res: Response) => {
  const { isOnline, isAvailable } = req.body;
  const updated = db.updateWorker(req.params.id, {
    ...(typeof isOnline === 'boolean' ? { isOnline } : {}),
    ...(typeof isAvailable === 'boolean' ? { isAvailable } : {})
  });
  if (!updated) {
    return res.status(404).json({ error: 'Worker not found' });
  }
  res.json(updated);
});

// Worker welfare details
workersRouter.get('/:id/welfare', (req: Request, res: Response) => {
  const worker = db.getWorkerById(req.params.id);
  if (!worker) {
    return res.status(404).json({ error: 'Worker not found' });
  }
  res.json({
    workerId: worker.id,
    name: worker.name,
    cooperativeName: worker.cooperativeName,
    welfareBalance: worker.welfareBalance || 12450,
    insurance: {
      status: 'ACTIVE',
      policyNumber: 'COOP-INS-TN-2025-0041',
      provider: 'Cooperative Labour Welfare Trust',
      policyType: 'Group Personal Accident & Health',
      coverageAmount: 200000,
      validUntil: '2026-12-31'
    },
    benefits: [
      { title: 'Subsidized Tool Purchase', status: 'Eligible', limit: '₹15,000' },
      { title: 'Children School Education Aid', status: 'Active', amount: '₹8,000/yr' },
      { title: 'Medical OPD Reimbursement', status: 'Active', pool: '₹10,000' }
    ],
    trainingCourses: [
      { id: 'tr-1', title: 'Modern Inverter Circuit Safety', status: 'Available', hours: 4 },
      { id: 'tr-2', title: 'Apartment PRV & Hydro-Pneumatic Calibration', status: 'Completed', hours: 6 }
    ]
  });
});
