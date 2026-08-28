import { ProviderTypeCode, ServiceTier } from '../db/types.js';

export interface PriceBreakdown {
  basePrice: number;
  travelCharge: number;
  emergencyCharge: number;
  additionalCharge: number;
  discountAmount: number;
  totalAmount: number;
  workerPayout: number;
  workerBaseEarning: number;
  travelAllowance: number;
  emergencyBonus: number;
  cooperativeContribution: number;
  platformFee: number;
}

export function calculatePricing(params: {
  baseServiceRate: number;
  providerType: ProviderTypeCode;
  tier: ServiceTier;
  isEmergency: boolean;
  isApartment: boolean;
  emergencySurcharge?: number;
  discountPercent?: number;
}): PriceBreakdown {
  const {
    baseServiceRate,
    providerType,
    tier,
    isEmergency,
    isApartment,
    emergencySurcharge = 99,
    discountPercent = 0
  } = params;

  // Tier multiplier
  let tierMultiplier = 1.0;
  if (tier === 'standard') tierMultiplier = 1.6;
  if (tier === 'premium') tierMultiplier = 2.5;

  // Provider multiplier
  let providerMultiplier = 1.0;
  if (providerType === 'apartment_specialist') providerMultiplier = 1.15;
  if (providerType === 'independent') providerMultiplier = 1.05;
  if (providerType === 'premium') providerMultiplier = 1.40;

  const basePrice = Math.round(baseServiceRate * tierMultiplier * providerMultiplier);
  const travelCharge = 30; // Direct travel compensation
  const emergencyCharge = isEmergency ? emergencySurcharge : 0;
  const additionalCharge = 0;

  const grossTotal = basePrice + travelCharge + emergencyCharge + additionalCharge;
  const discountAmount = discountPercent > 0 ? Math.round((grossTotal * discountPercent) / 100) : 0;
  const totalAmount = Math.max(0, grossTotal - discountAmount);

  // Transparent Fair Wage Calculation (Section 15):
  // 100% of travel charge goes directly to the worker
  // Worker gets 82% of base service rate
  // Cooperative welfare pool gets 10% (for insurance and member fund)
  // CoServe platform maintenance fee is only 8% (affordable cooperative model)
  const workerBaseEarning = Math.round(basePrice * 0.82);
  const travelAllowance = travelCharge;
  const emergencyBonus = isEmergency ? Math.round(emergencyCharge * 0.85) : 0;
  const workerPayout = workerBaseEarning + travelAllowance + emergencyBonus;

  const cooperativeContribution = Math.round(basePrice * 0.10);
  const platformFee = totalAmount - workerPayout - cooperativeContribution;

  return {
    basePrice,
    travelCharge,
    emergencyCharge,
    additionalCharge,
    discountAmount,
    totalAmount,
    workerPayout,
    workerBaseEarning,
    travelAllowance,
    emergencyBonus,
    cooperativeContribution,
    platformFee: Math.max(0, platformFee)
  };
}
