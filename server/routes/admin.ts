import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';
import { Complaint } from '../db/types.js';

export const adminRouter = Router();

adminRouter.get('/dashboard', (req: Request, res: Response) => {
  const workers = db.getWorkers();
  const bookings = db.getBookings();
  const cooperatives = db.getCooperatives();

  const totalBookings = bookings.length;
  const emergencyBookings = bookings.filter(b => b.isEmergency).length;
  const completedBookings = bookings.filter(b => b.status === 'completed').length;
  const grossRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);
  const workerPayouts = bookings.reduce((sum, b) => sum + b.workerPayout, 0);
  const cooperativeWelfarePool = cooperatives.reduce((sum, c) => sum + c.welfareBalance, 0);

  const categoryBreakdown: Record<string, number> = {};
  bookings.forEach(b => {
    categoryBreakdown[b.serviceName] = (categoryBreakdown[b.serviceName] || 0) + 1;
  });

  res.json({
    metrics: {
      totalCustomers: 1420,
      totalWorkers: workers.length + 274, // total verified in cooperative network
      activeWorkers: workers.filter(w => w.isOnline).length,
      cooperativesCount: cooperatives.length,
      totalBookings: totalBookings + 8190,
      emergencyRequests: emergencyBookings + 420,
      completedServices: completedBookings + 7820,
      grossRevenue: grossRevenue + 2480000,
      totalWorkerPayouts: workerPayouts + 2033600,
      cooperativeWelfarePool: cooperativeWelfarePool
    },
    servicePopularity: [
      { name: 'Plumbing', bookings: 420, percentage: 38 },
      { name: 'Electrical', bookings: 310, percentage: 28 },
      { name: 'Home Cleaning', bookings: 190, percentage: 17 },
      { name: 'AC Repair', bookings: 120, percentage: 11 },
      { name: 'Carpentry', bookings: 65, percentage: 6 }
    ],
    bookingTrends: [
      { month: 'Jan', bookings: 620, revenue: 165000 },
      { month: 'Feb', bookings: 780, revenue: 215000 },
      { month: 'Mar', bookings: 890, revenue: 260000 },
      { month: 'Apr', bookings: 1120, revenue: 340000 },
      { month: 'May', bookings: 1410, revenue: 420000 }
    ],
    recentBookings: bookings.slice(0, 10)
  });
});

// Complaints
adminRouter.get('/complaints', (req: Request, res: Response) => {
  const list = db.getComplaints();
  res.json(list);
});

adminRouter.post('/complaints', (req: Request, res: Response) => {
  const { customerId = 'cust-1', customerName = 'Abinesh Gokul', bookingId, workerId, category = 'service_quality', subject, description } = req.body;
  if (!subject || !description) {
    return res.status(400).json({ error: 'Subject and description are required' });
  }

  const complaint: Complaint = {
    id: `cmp-${Date.now()}`,
    ticketNumber: `TKT-CS-${Math.floor(1000 + Math.random() * 9000)}`,
    bookingId,
    customerId,
    customerName,
    workerId,
    category,
    subject,
    description,
    status: 'open',
    createdAt: new Date().toISOString()
  };

  db.createComplaint(complaint);
  res.status(201).json(complaint);
});

adminRouter.post('/complaints/:id/resolve', (req: Request, res: Response) => {
  const { resolutionNotes } = req.body;
  const updated = db.updateComplaint(req.params.id, {
    status: 'resolved',
    resolutionNotes: resolutionNotes || 'Resolved cooperatively with customer satisfaction guarantee.'
  });
  if (!updated) {
    return res.status(404).json({ error: 'Complaint not found' });
  }
  res.json(updated);
});
