export type UserRole = 'customer' | 'worker' | 'cooperative_admin' | 'apartment_admin' | 'platform_admin';
export type ProviderTypeCode = 'cooperative' | 'apartment_specialist' | 'independent' | 'premium';
export type ServiceTier = 'budget' | 'standard' | 'premium';
export type BookingStatus = 'pending' | 'confirmed' | 'worker_accepted' | 'worker_on_way' | 'arrived' | 'in_progress' | 'completed' | 'cancelled';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  preferredLanguage: string;
  avatarUrl?: string;
  customerId?: string;
  workerId?: string;
}

export interface LocationArea {
  id: string;
  name: string;
  city: string;
  state: string;
  pincode: string;
  latitude: number;
  longitude: number;
  radiusKm: number;
}

export interface ServiceCategory {
  id: string;
  name: string;
  code: string;
  description: string;
  icon: string;
  isEmergencyEligible: boolean;
  isApartmentEligible: boolean;
  displayOrder: number;
}

export interface ServiceItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  budgetPrice: number;
  standardPrice: number;
  premiumPrice: number;
  estimatedDurationMins: number;
  inclusions: string;
  exclusions: string;
  isEmergencySupported: boolean;
  emergencySurcharge: number;
}

export interface ProviderType {
  id: string;
  code: ProviderTypeCode;
  name: string;
  tagline: string;
  description: string;
  priceMultiplier: number;
  badgeLabel: string;
}

export interface Worker {
  id: string;
  userId: string;
  name: string;
  phone: string;
  email: string;
  cooperativeId?: string;
  cooperativeName?: string;
  providerType: ProviderTypeCode;
  serviceCategoryId: string;
  categoryName: string;
  experienceYears: number;
  apartmentJobsCount: number;
  totalJobsCompleted: number;
  rating: number;
  totalReviews: number;
  baseRate: number;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  isOnline: boolean;
  isAvailable: boolean;
  currentLatitude: number;
  currentLongitude: number;
  responseTimeMinutes: number;
  bio: string;
  skills: string[];
  certificates: { title: string; issuingBody: string; year: number }[];
  distanceKm?: number;
  matchScore?: number;
  welfareBalance?: number;
  insuranceActive?: boolean;
}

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

export interface Booking {
  id: string;
  bookingReference: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  workerId: string;
  workerName: string;
  workerPhone: string;
  serviceId: string;
  serviceName: string;
  cooperativeId?: string;
  cooperativeName?: string;
  providerType: ProviderTypeCode;
  tier: ServiceTier;
  status: BookingStatus;
  isEmergency: boolean;
  isApartment: boolean;
  apartmentDetails?: string;
  serviceAddress: string;
  latitude: number;
  longitude: number;
  scheduledDate: string;
  scheduledTime: string;
  problemDescription: string;
  problemImageUrl?: string;
  basePrice: number;
  travelCharge: number;
  emergencyCharge: number;
  additionalCharge: number;
  discountAmount: number;
  totalAmount: number;
  workerPayout: number;
  cooperativeContribution: number;
  platformFee: number;
  arrivalOtp: string;
  completionOtp: string;
  arrivalOtpVerified: boolean;
  completionOtpVerified: boolean;
  workerLatitude?: number;
  workerLongitude?: number;
  etaMinutes?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  bookingId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  workerName: string;
  cooperativeName: string;
  serviceTitle: string;
  baseCharge: number;
  travelCharge: number;
  additionalCharge: number;
  emergencySurcharge: number;
  welfareContribution: number;
  grandTotal: number;
  workerPayoutAmount: number;
  paymentMode: string;
  issuedAt: string;
}

export interface Review {
  id: string;
  bookingId: string;
  customerId: string;
  customerName: string;
  workerId: string;
  overallRating: number;
  professionalismRating: number;
  punctualityRating: number;
  pricingSatisfactionRating: number;
  behaviorRating: number;
  comment: string;
  createdAt: string;
}

export interface Complaint {
  id: string;
  ticketNumber: string;
  bookingId?: string;
  customerId: string;
  customerName: string;
  workerId?: string;
  category: string;
  subject: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'rejected';
  resolutionNotes?: string;
  createdAt: string;
}

export interface ApartmentAssociation {
  id: string;
  userId: string;
  societyName: string;
  registrationCode: string;
  address: string;
  locationId: string;
  totalBlocks: number;
  totalFlats: number;
  contactPerson: string;
  contactPhone: string;
  isVerified: boolean;
}

export interface GroupBooking {
  id: string;
  associationId: string;
  associationName: string;
  serviceId: string;
  serviceName: string;
  title: string;
  minHouseholds: number;
  joinedHouseholds: number;
  discountPerFlatPercentage: number;
  scheduledDate: string;
  status: 'open' | 'locked' | 'in_service' | 'completed';
}

export interface DemandPrediction {
  id: string;
  locationId: string;
  locationName: string;
  serviceCategoryId: string;
  categoryName: string;
  predictedDate: string;
  timeWindow: string;
  demandLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  demandPercentageIncrease: number;
  recommendedWorkers: number;
  availableWorkers: number;
  workerShortage: number;
}

export interface WorkforceAllocation {
  id: string;
  cooperativeId: string;
  cooperativeName: string;
  sourceLocation: string;
  targetLocation: string;
  serviceCategory: string;
  recommendedWorkerCount: number;
  urgency: 'normal' | 'high' | 'immediate';
  reason: string;
  status: 'suggested' | 'deployed' | 'completed';
}

export interface ProblemDiagnosis {
  query: string;
  categoryCode: string;
  categoryName: string;
  identifiedProblem: string;
  recommendedServiceId: string;
  recommendedServiceName: string;
  recommendedTier: 'budget' | 'standard' | 'premium';
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  urgency: 'routine' | 'same_day' | 'emergency';
  explanation: string;
}

export interface Cooperative {
  id: string;
  name: string;
  registrationNumber: string;
  zone: string;
  totalWorkers: number;
  activeWorkersToday: number;
  welfareFundBalance: number;
  insuranceCoverAmount: number;
  averageRating: number;
}
