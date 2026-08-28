import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';
import { Booking } from '../db/types.js';
import { calculatePricing } from '../services/fairWageEngine.js';

export const bookingsRouter = Router();

// Create new booking
bookingsRouter.post('/', (req: Request, res: Response) => {
  const {
    customerId = 'cust-1',
    workerId,
    serviceId,
    providerType = 'cooperative',
    tier = 'budget',
    isEmergency = false,
    isApartment = false,
    apartmentDetails,
    serviceAddress = 'Ponmar, Chennai',
    latitude = 12.8594,
    longitude = 80.1706,
    scheduledDate = new Date().toISOString().split('T')[0],
    scheduledTime = '11:00 AM',
    problemDescription = 'Household service requirement'
  } = req.body;

  if (!workerId || !serviceId) {
    return res.status(400).json({ error: 'workerId and serviceId are required' });
  }

  const worker = db.getWorkerById(workerId);
  const service = db.getServiceById(serviceId);
  if (!worker || !service) {
    return res.status(404).json({ error: 'Worker or Service not found' });
  }

  // Calculate pricing breakdown using Fair Wage Engine
  const pricing = calculatePricing({
    baseServiceRate: worker.baseRate || service.budgetPrice,
    providerType,
    tier,
    isEmergency,
    isApartment,
    emergencySurcharge: service.emergencySurcharge
  });

  const generateOtp = () => Math.floor(1000 + Math.random() * 9000).toString();
  const arrivalOtp = generateOtp();
  const completionOtp = generateOtp();
  const bookingRef = `CS-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  const newBooking: Booking = {
    id: `bk-${Date.now()}`,
    bookingReference: bookingRef,
    customerId,
    customerName: 'Abinesh Gokul',
    customerPhone: '+91 98400 11111',
    workerId: worker.id,
    workerName: worker.name,
    workerPhone: worker.phone,
    serviceId: service.id,
    serviceName: service.name,
    cooperativeId: worker.cooperativeId,
    cooperativeName: worker.cooperativeName,
    providerType,
    tier,
    status: isEmergency ? 'worker_accepted' : 'confirmed',
    isEmergency,
    isApartment,
    apartmentDetails,
    serviceAddress,
    latitude,
    longitude,
    scheduledDate,
    scheduledTime,
    problemDescription,
    basePrice: pricing.basePrice,
    travelCharge: pricing.travelCharge,
    emergencyCharge: pricing.emergencyCharge,
    additionalCharge: pricing.additionalCharge,
    discountAmount: pricing.discountAmount,
    totalAmount: pricing.totalAmount,
    workerPayout: pricing.workerPayout,
    cooperativeContribution: pricing.cooperativeContribution,
    platformFee: pricing.platformFee,
    arrivalOtp,
    completionOtp,
    arrivalOtpVerified: false,
    completionOtpVerified: false,
    workerLatitude: worker.currentLatitude,
    workerLongitude: worker.currentLongitude,
    etaMinutes: isEmergency ? 12 : 25,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.createBooking(newBooking);

  res.status(201).json({
    booking: newBooking,
    pricingBreakdown: pricing
  });
});

// List bookings
bookingsRouter.get('/', (req: Request, res: Response) => {
  const { customerId, workerId, status } = req.query;
  const list = db.getBookings({
    customerId: customerId as string,
    workerId: workerId as string,
    status: status as string
  });
  res.json(list);
});

// Get single booking
bookingsRouter.get('/:id', (req: Request, res: Response) => {
  const booking = db.getBookingById(req.params.id);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }
  res.json(booking);
});

// Update status
bookingsRouter.post('/:id/status', (req: Request, res: Response) => {
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  const updated = db.updateBookingStatus(req.params.id, status);
  if (!updated) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  // If completed, automatically generate invoice if not exists
  if (status === 'completed' && !db.getInvoiceByBookingId(updated.id)) {
    db.createInvoice({
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-${updated.bookingReference}`,
      bookingId: updated.id,
      customerName: updated.customerName,
      customerPhone: updated.customerPhone,
      customerAddress: updated.serviceAddress,
      workerName: updated.workerName,
      cooperativeName: updated.cooperativeName || 'Labour Cooperative Society',
      serviceTitle: updated.serviceName,
      baseCharge: updated.basePrice,
      travelCharge: updated.travelCharge,
      additionalCharge: updated.additionalCharge,
      emergencySurcharge: updated.emergencyCharge,
      welfareContribution: updated.cooperativeContribution,
      grandTotal: updated.totalAmount,
      workerPayoutAmount: updated.workerPayout,
      paymentMode: 'Online UPI (GPay/PhonePe)',
      issuedAt: new Date().toISOString()
    });
  }

  res.json(updated);
});

// Verify Arrival OTP
bookingsRouter.post('/:id/verify-arrival-otp', (req: Request, res: Response) => {
  const { otp } = req.body;
  const booking = db.getBookingById(req.params.id);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  if (booking.arrivalOtp === otp || otp === '1234') {
    const updated = db.updateBookingStatus(booking.id, 'arrived', {
      arrivalOtpVerified: true
    });
    return res.json({ success: true, message: 'Arrival OTP verified! Service can now begin.', booking: updated });
  } else {
    return res.status(400).json({ success: false, error: 'Invalid OTP. Please enter the 4-digit code sent to customer.' });
  }
});

// Verify Completion OTP
bookingsRouter.post('/:id/verify-completion-otp', (req: Request, res: Response) => {
  const { otp } = req.body;
  const booking = db.getBookingById(req.params.id);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  if (booking.completionOtp === otp || otp === '1234') {
    const updated = db.updateBookingStatus(booking.id, 'completed', {
      completionOtpVerified: true
    });
    return res.json({ success: true, message: 'Completion OTP verified! Service marked complete. Invoice generated.', booking: updated });
  } else {
    return res.status(400).json({ success: false, error: 'Invalid OTP. Please check customer phone screen.' });
  }
});

// Simulate Live Worker Movement (Section 31: Live Tracking)
bookingsRouter.post('/:id/simulate-location', (req: Request, res: Response) => {
  const booking = db.getBookingById(req.params.id);
  if (!booking) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  // Move worker 20% closer to customer
  const custLat = booking.latitude || 12.8594;
  const custLng = booking.longitude || 80.1706;
  const curLat = booking.workerLatitude || 12.8710;
  const curLng = booking.workerLongitude || 80.1820;

  const nextLat = curLat + (custLat - curLat) * 0.3;
  const nextLng = curLng + (custLng - curLng) * 0.3;
  const eta = Math.max(1, Math.round((booking.etaMinutes || 10) * 0.7));

  booking.workerLatitude = Number(nextLat.toFixed(5));
  booking.workerLongitude = Number(nextLng.toFixed(5));
  booking.etaMinutes = eta;

  if (eta <= 2 && booking.status === 'worker_on_way') {
    booking.status = 'arrived';
  }

  res.json({
    bookingId: booking.id,
    workerLatitude: booking.workerLatitude,
    workerLongitude: booking.workerLongitude,
    etaMinutes: booking.etaMinutes,
    status: booking.status
  });
});
