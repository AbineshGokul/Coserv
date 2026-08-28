import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';
import { GroupBooking } from '../db/types.js';

export const apartmentsRouter = Router();

apartmentsRouter.get('/associations', (req: Request, res: Response) => {
  const associations = db.getAssociations();
  res.json(associations);
});

apartmentsRouter.get('/group-bookings', (req: Request, res: Response) => {
  const groupBookings = db.getGroupBookings();
  res.json(groupBookings);
});

apartmentsRouter.post('/group-bookings', (req: Request, res: Response) => {
  const {
    associationId = 'assoc-greenvalley',
    associationName = 'Green Valley Residents Welfare Association',
    serviceId = 'srv-ac-service',
    serviceName = 'AC Jet Foam Servicing',
    title,
    minHouseholds = 5,
    discountPerFlatPercentage = 15.0,
    scheduledDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required for group booking drive' });
  }

  const gb: GroupBooking = {
    id: `gb-${Date.now()}`,
    associationId,
    associationName,
    serviceId,
    serviceName,
    title,
    minHouseholds: Number(minHouseholds),
    joinedHouseholds: 1,
    discountPerFlatPercentage: Number(discountPerFlatPercentage),
    scheduledDate,
    status: 'open'
  };

  db.createGroupBooking(gb);
  res.status(201).json(gb);
});

apartmentsRouter.post('/group-bookings/:id/join', (req: Request, res: Response) => {
  const updated = db.joinGroupBooking(req.params.id);
  if (!updated) {
    return res.status(404).json({ error: 'Group booking drive not found' });
  }
  res.json({
    success: true,
    message: `You successfully joined the group booking! Current joined: ${updated.joinedHouseholds}/${updated.minHouseholds}`,
    groupBooking: updated
  });
});
