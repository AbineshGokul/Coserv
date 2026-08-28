import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';
import { rankWorkers } from '../services/matchingEngine.js';
import { calculatePricing } from '../services/fairWageEngine.js';
import { Booking } from '../db/types.js';

export const emergencyRouter = Router();

emergencyRouter.post('/dispatch', (req: Request, res: Response) => {
  const {
    emergencyType = 'Water Leakage',
    latitude = 12.8594,
    longitude = 80.1706,
    address = 'Ponmar, Chennai 600127',
    description = 'Urgent household breakdown',
    customerId = 'cust-1'
  } = req.body;

  // Map emergency type to category
  let categoryId = 'cat-plumb';
  let serviceId = 'srv-plumb-pipe';
  const typeLower = emergencyType.toLowerCase();

  if (typeLower.includes('elec') || typeLower.includes('power') || typeLower.includes('spark') || typeLower.includes('shock')) {
    categoryId = 'cat-elec';
    serviceId = 'srv-elec-mcb';
  } else if (typeLower.includes('ac') || typeLower.includes('gas')) {
    categoryId = 'cat-ac';
    serviceId = 'srv-ac-repair';
  } else if (typeLower.includes('lock') || typeLower.includes('door')) {
    categoryId = 'cat-carp';
    serviceId = 'srv-carp-lock';
  }

  const allWorkers = db.getWorkers();
  // Rank with isEmergency: true so distance and availability take high priority
  const ranked = rankWorkers(allWorkers, {
    customerLat: latitude,
    customerLng: longitude,
    serviceCategoryId: categoryId,
    isEmergency: true
  });

  const assignedWorker = ranked[0] || allWorkers[0];
  const service = db.getServiceById(serviceId)!;

  const pricing = calculatePricing({
    baseServiceRate: assignedWorker.baseRate || service.budgetPrice,
    providerType: assignedWorker.providerType,
    tier: 'budget',
    isEmergency: true,
    isApartment: true,
    emergencySurcharge: 99
  });

  const arrivalOtp = Math.floor(1000 + Math.random() * 9000).toString();
  const completionOtp = Math.floor(1000 + Math.random() * 9000).toString();
  const etaMinutes = assignedWorker.responseTimeMinutes || 12;

  const emergencyBooking: Booking = {
    id: `bk-emerg-${Date.now()}`,
    bookingReference: `EMERG-${Math.floor(1000 + Math.random() * 9000)}`,
    customerId,
    customerName: 'Abinesh Gokul',
    customerPhone: '+91 98400 11111',
    workerId: assignedWorker.id,
    workerName: assignedWorker.name,
    workerPhone: assignedWorker.phone,
    serviceId: service.id,
    serviceName: `[EMERGENCY] ${emergencyType} Resolution`,
    cooperativeId: assignedWorker.cooperativeId,
    cooperativeName: assignedWorker.cooperativeName,
    providerType: assignedWorker.providerType,
    tier: 'budget',
    status: 'worker_accepted',
    isEmergency: true,
    isApartment: true,
    serviceAddress: address,
    latitude,
    longitude,
    scheduledDate: new Date().toISOString().split('T')[0],
    scheduledTime: 'IMMEDIATE DISPATCH',
    problemDescription: `[EMERGENCY DISPATCH: ${emergencyType}] ${description}`,
    basePrice: pricing.basePrice,
    travelCharge: pricing.travelCharge,
    emergencyCharge: pricing.emergencyCharge,
    additionalCharge: 0,
    discountAmount: 0,
    totalAmount: pricing.totalAmount,
    workerPayout: pricing.workerPayout,
    cooperativeContribution: pricing.cooperativeContribution,
    platformFee: pricing.platformFee,
    arrivalOtp,
    completionOtp,
    arrivalOtpVerified: false,
    completionOtpVerified: false,
    workerLatitude: assignedWorker.currentLatitude,
    workerLongitude: assignedWorker.currentLongitude,
    etaMinutes,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.createBooking(emergencyBooking);

  res.status(201).json({
    success: true,
    message: `Nearest verified professional ${assignedWorker.name} found! Estimated arrival: ${etaMinutes} minutes.`,
    booking: emergencyBooking,
    assignedWorker,
    pricingBreakdown: pricing
  });
});
