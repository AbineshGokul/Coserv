import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';
import { Review } from '../db/types.js';

export const reviewsRouter = Router();

reviewsRouter.post('/', (req: Request, res: Response) => {
  const {
    bookingId,
    customerId = 'cust-1',
    customerName = 'Abinesh Gokul',
    workerId,
    overallRating = 5,
    professionalismRating = 5,
    punctualityRating = 5,
    pricingSatisfactionRating = 5,
    behaviorRating = 5,
    comment = ''
  } = req.body;

  if (!bookingId || !workerId) {
    return res.status(400).json({ error: 'bookingId and workerId are required' });
  }

  const review: Review = {
    id: `rev-${Date.now()}`,
    bookingId,
    customerId,
    customerName,
    workerId,
    overallRating: Number(overallRating),
    professionalismRating: Number(professionalismRating),
    punctualityRating: Number(punctualityRating),
    pricingSatisfactionRating: Number(pricingSatisfactionRating),
    behaviorRating: Number(behaviorRating),
    comment,
    createdAt: new Date().toISOString()
  };

  const created = db.createReview(review);
  res.status(201).json(created);
});

reviewsRouter.get('/worker/:workerId', (req: Request, res: Response) => {
  const reviews = db.getReviews(req.params.workerId);
  res.json(reviews);
});
