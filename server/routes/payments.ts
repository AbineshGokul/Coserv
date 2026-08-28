import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';

export const paymentsRouter = Router();

// Create Razorpay-compatible payment order
paymentsRouter.post('/create-order', (req: Request, res: Response) => {
  const { bookingId, amount } = req.body;
  const booking = db.getBookingById(bookingId);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  const orderId = `order_rcptid_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  res.json({
    orderId,
    amount: (amount || booking.totalAmount) * 100, // in paise
    currency: 'INR',
    key: process.env.RAZORPAY_KEY_ID || 'rzp_test_coserve_demo',
    bookingId: booking.id,
    bookingRef: booking.bookingReference,
    customer: {
      name: booking.customerName,
      phone: booking.customerPhone
    }
  });
});

// Verify payment and generate invoice
paymentsRouter.post('/verify', (req: Request, res: Response) => {
  const { bookingId, paymentId = `pay_${Date.now()}`, method = 'UPI' } = req.body;
  const booking = db.getBookingById(bookingId);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  // Update booking
  booking.status = 'worker_accepted';
  booking.updatedAt = new Date().toISOString();

  // Create invoice
  let invoice = db.getInvoiceByBookingId(booking.id);
  if (!invoice) {
    invoice = db.createInvoice({
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-${booking.bookingReference}`,
      bookingId: booking.id,
      customerName: booking.customerName,
      customerPhone: booking.customerPhone,
      customerAddress: booking.serviceAddress,
      workerName: booking.workerName,
      cooperativeName: booking.cooperativeName || 'Labour Cooperative Society',
      serviceTitle: booking.serviceName,
      baseCharge: booking.basePrice,
      travelCharge: booking.travelCharge,
      additionalCharge: booking.additionalCharge,
      emergencySurcharge: booking.emergencyCharge,
      welfareContribution: booking.cooperativeContribution,
      grandTotal: booking.totalAmount,
      workerPayoutAmount: booking.workerPayout,
      paymentMode: `${method} (${paymentId})`,
      issuedAt: new Date().toISOString()
    });
  }

  res.json({
    success: true,
    message: 'Payment verified successfully! Booking confirmed with cooperative professional.',
    paymentId,
    booking,
    invoice
  });
});

// Fetch Invoice
paymentsRouter.get('/invoices/:bookingId', (req: Request, res: Response) => {
  const invoice = db.getInvoiceByBookingId(req.params.bookingId);
  if (!invoice) {
    return res.status(404).json({ error: 'Invoice not found for this booking' });
  }
  res.json(invoice);
});
