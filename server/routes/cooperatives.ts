import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';

export const cooperativesRouter = Router();

cooperativesRouter.get('/', (req: Request, res: Response) => {
  const cooperatives = db.getCooperatives();
  res.json(cooperatives);
});

cooperativesRouter.get('/:id', (req: Request, res: Response) => {
  const coop = db.getCooperativeById(req.params.id);
  if (!coop) {
    return res.status(404).json({ error: 'Cooperative society not found' });
  }
  res.json(coop);
});

cooperativesRouter.get('/:id/stats', (req: Request, res: Response) => {
  const coop = db.getCooperativeById(req.params.id);
  if (!coop) {
    return res.status(404).json({ error: 'Cooperative society not found' });
  }

  const allWorkers = db.getWorkers();
  const coopWorkers = allWorkers.filter(w => w.cooperativeId === coop.id);
  const activeWorkers = coopWorkers.filter(w => w.isOnline).length;

  const allBookings = db.getBookings();
  const coopBookings = allBookings.filter(b => b.cooperativeId === coop.id);
  const completedJobs = coopBookings.filter(b => b.status === 'completed').length;

  const totalWorkerPayout = coopBookings.reduce((sum, b) => sum + b.workerPayout, 0);
  const totalWelfareFund = coop.welfareBalance;

  res.json({
    cooperative: coop,
    totalWorkers: coopWorkers.length,
    activeWorkers,
    totalJobs: completedJobs || coop.totalJobsCompleted,
    totalWorkerPayout,
    welfareFundBalance: totalWelfareFund,
    insuranceActiveMembers: coopWorkers.length,
    workers: coopWorkers
  });
});
