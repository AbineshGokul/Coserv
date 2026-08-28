import { Worker } from '../db/types.js';

// Haversine distance calculator in kilometers
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  return Number(d.toFixed(1));
}

export interface MatchingCriteria {
  customerLat: number;
  customerLng: number;
  serviceCategoryId: string;
  providerType?: string;
  maxBudget?: number;
  isEmergency?: boolean;
  isApartment?: boolean;
  requiredSkill?: string;
}

export function rankWorkers(workers: Worker[], criteria: MatchingCriteria): Worker[] {
  const {
    customerLat,
    customerLng,
    serviceCategoryId,
    providerType,
    maxBudget,
    isEmergency,
    isApartment,
    requiredSkill
  } = criteria;

  // Filter candidates matching category
  let candidates = workers.filter(w => w.serviceCategoryId === serviceCategoryId);

  if (providerType && providerType !== 'all') {
    candidates = candidates.filter(w => w.providerType === providerType);
  }

  // Calculate scores for each candidate
  const scored = candidates.map(worker => {
    const distanceKm = calculateDistanceKm(customerLat, customerLng, worker.currentLatitude, worker.currentLongitude);

    // 1. Distance score (0-100): < 2km = 100, 10km = 20
    const distanceScore = Math.max(0, 100 - (distanceKm * 8));

    // 2. Skill score (0-100): checks if specific skill matches or category depth
    let skillScore = 80;
    if (requiredSkill) {
      const hasExactSkill = worker.skills.some(s => s.toLowerCase().includes(requiredSkill.toLowerCase()));
      skillScore = hasExactSkill ? 100 : 60;
    }

    // 3. Availability score (0-100)
    const availabilityScore = worker.isOnline && worker.isAvailable ? 100 : 20;

    // 4. Rating score (0-100): 5.0 -> 100, 4.0 -> 80
    const ratingScore = (worker.rating / 5.0) * 100;

    // 5. Experience score (0-100): 10+ years = 100, 5 years = 70
    const expScore = Math.min(100, (worker.experienceYears / 10) * 100);

    // 6. Price suitability (0-100): lower base rate is more affordable for middle-class families
    let priceScore = 90;
    if (maxBudget && maxBudget > 0) {
      if (worker.baseRate <= maxBudget) {
        priceScore = 100;
      } else {
        priceScore = Math.max(20, 100 - ((worker.baseRate - maxBudget) / 5));
      }
    }

    // 7. Apartment bonus if apartment mode
    let apartmentBonus = 0;
    if (isApartment && worker.apartmentJobsCount > 100) {
      apartmentBonus = 15;
    }

    // 8. Response time score
    const responseScore = Math.max(20, 100 - (worker.responseTimeMinutes * 4));

    // Weighted match score calculation (Section 19):
    let matchScore: number;
    if (isEmergency) {
      // Prioritize proximity, immediate response, and verified availability
      matchScore =
        (distanceScore * 0.35) +
        (availabilityScore * 0.25) +
        (responseScore * 0.20) +
        (ratingScore * 0.10) +
        (skillScore * 0.10);
    } else {
      // Standard balanced matching
      matchScore =
        (distanceScore * 0.25) +
        (skillScore * 0.20) +
        (availabilityScore * 0.15) +
        (ratingScore * 0.10) +
        (expScore * 0.10) +
        (priceScore * 0.10) +
        (responseScore * 0.05) +
        (apartmentBonus * 0.05);
    }

    return {
      ...worker,
      distanceKm,
      matchScore: Math.round(matchScore)
    };
  });

  // Sort descending by match score
  return scored.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
}
