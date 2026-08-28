import {
  User, LocationArea, Cooperative, ServiceCategory, ServiceItem,
  ProviderType, Worker, Customer, Booking, Invoice, Review,
  Complaint, ApartmentAssociation, GroupBooking, DemandPrediction, WorkforceAllocation
} from './types.js';

export const initialLocations: LocationArea[] = [
  { id: 'loc-ponmar', name: 'Ponmar', city: 'Chennai', state: 'Tamil Nadu', pincode: '600127', latitude: 12.8594, longitude: 80.1706, radiusKm: 12 },
  { id: 'loc-medavakkam', name: 'Medavakkam', city: 'Chennai', state: 'Tamil Nadu', pincode: '600100', latitude: 12.9209, longitude: 80.1912, radiusKm: 10 },
  { id: 'loc-tambaram', name: 'Tambaram', city: 'Chennai', state: 'Tamil Nadu', pincode: '600045', latitude: 12.9249, longitude: 80.1000, radiusKm: 15 },
  { id: 'loc-sholinganallur', name: 'Sholinganallur', city: 'Chennai', state: 'Tamil Nadu', pincode: '600119', latitude: 12.9010, longitude: 80.2279, radiusKm: 12 },
  { id: 'loc-velachery', name: 'Velachery', city: 'Chennai', state: 'Tamil Nadu', pincode: '600042', latitude: 12.9815, longitude: 80.2180, radiusKm: 10 }
];

export const initialCooperatives: Cooperative[] = [
  {
    id: 'coop-ponmar',
    name: 'Ponmar Labour & Artisan Cooperative Society Ltd.',
    societyRegNumber: 'SOC/CHE/2021/412',
    locationId: 'loc-ponmar',
    address: '42, Mambakkam Main Road, Ponmar, Chennai 600127',
    welfareFundPercentage: 5.0,
    presidentName: 'P. Selvam',
    secretaryName: 'M. Anbazhagan',
    phone: '+91 98401 11223',
    email: 'ponmar.coop@coserve.org',
    totalWorkers: 68,
    totalJobsCompleted: 1420,
    welfareBalance: 185400.0,
    isVerified: true
  },
  {
    id: 'coop-medavakkam',
    name: 'Medavakkam Cooperative Home Services Guild',
    societyRegNumber: 'SOC/CHE/2020/388',
    locationId: 'loc-medavakkam',
    address: '18, Velachery Main Road, Medavakkam, Chennai 600100',
    welfareFundPercentage: 5.0,
    presidentName: 'R. Natarajan',
    secretaryName: 'K. Sundaram',
    phone: '+91 98402 33445',
    email: 'medavakkam.coop@coserve.org',
    totalWorkers: 94,
    totalJobsCompleted: 2810,
    welfareBalance: 320500.0,
    isVerified: true
  },
  {
    id: 'coop-tambaram',
    name: 'Tambaram Industrial & Municipal Service Cooperative',
    societyRegNumber: 'SOC/CHE/2019/271',
    locationId: 'loc-tambaram',
    address: '104, GST Road, Tambaram West, Chennai 600045',
    welfareFundPercentage: 5.0,
    presidentName: 'G. Murugan',
    secretaryName: 'V. Kannan',
    phone: '+91 98403 55667',
    email: 'tambaram.coop@coserve.org',
    totalWorkers: 112,
    totalJobsCompleted: 3950,
    welfareBalance: 442100.0,
    isVerified: true
  }
];

export const initialProviderTypes: ProviderType[] = [
  {
    id: 'pt-coop',
    code: 'cooperative',
    name: 'Cooperative Professional',
    tagline: 'Verified cooperative worker • Affordable pricing • Local worker',
    description: 'Affiliated with government-registered labour cooperative societies. Affordable pricing, high trust, and 100% fair wages.',
    priceMultiplier: 1.0,
    badgeLabel: 'Cooperative Verified'
  },
  {
    id: 'pt-apt',
    code: 'apartment_specialist',
    name: 'Apartment Specialist',
    tagline: 'Expert in apartment plumbing, electrical & maintenance',
    description: 'Extensive experience in high-rise plumbing shafts, apartment distribution panels, common area systems, and association SOPs.',
    priceMultiplier: 1.15,
    badgeLabel: 'Apartment Specialist'
  },
  {
    id: 'pt-indep',
    code: 'independent',
    name: 'Independent Professional',
    tagline: 'Local verified technician • Flexible pricing',
    description: 'Vetted local neighborhood technician offering flexible scheduling for independent homes and villas.',
    priceMultiplier: 1.05,
    badgeLabel: 'Local Professional'
  },
  {
    id: 'pt-premium',
    code: 'premium',
    name: 'Premium Professional',
    tagline: '10+ years experience • Priority arrival • Guaranteed quality',
    description: 'Top-tier master craftsmen with over 10+ years experience, emergency priority response, and 60-day workmanship guarantee.',
    priceMultiplier: 1.4,
    badgeLabel: 'Premium Master'
  }
];

export const initialCategories: ServiceCategory[] = [
  { id: 'cat-plumb', name: 'Plumbing', code: 'plumbing', description: 'Pipes, taps, leakages, bathroom fittings, tanks, and pumps', icon: 'Wrench', isEmergencyEligible: true, isApartmentEligible: true, displayOrder: 1 },
  { id: 'cat-elec', name: 'Electrical', code: 'electrical', description: 'Wiring, MCB tripping, lights, fans, inverters, and switchboards', icon: 'Zap', isEmergencyEligible: true, isApartmentEligible: true, displayOrder: 2 },
  { id: 'cat-clean', name: 'Home Cleaning', code: 'cleaning', description: 'Full house deep cleaning, kitchen, bathroom, and sanitization', icon: 'Sparkles', isEmergencyEligible: false, isApartmentEligible: true, displayOrder: 3 },
  { id: 'cat-ac', name: 'AC Repair & Service', code: 'ac_repair', description: 'AC filter cleaning, gas recharge, cooling issues, and install', icon: 'Wind', isEmergencyEligible: true, isApartmentEligible: true, displayOrder: 4 },
  { id: 'cat-carp', name: 'Carpentry', code: 'carpentry', description: 'Door locks, hinges, wooden repairs, modular kitchen fixes', icon: 'Hammer', isEmergencyEligible: true, isApartmentEligible: true, displayOrder: 5 },
  { id: 'cat-paint', name: 'Painting', code: 'painting', description: 'Interior touch-ups, waterproof coating, exterior and apartment painting', icon: 'Paintbrush', isEmergencyEligible: false, isApartmentEligible: true, displayOrder: 6 },
  { id: 'cat-appliance', name: 'Appliance Repair', code: 'appliance_repair', description: 'Washing machine, refrigerator, microwave, and RO water purifier', icon: 'Tv', isEmergencyEligible: true, isApartmentEligible: true, displayOrder: 7 },
  { id: 'cat-pest', name: 'Pest Control', code: 'pest_control', description: 'Cockroach, termite, bed bug, and mosquito management', icon: 'ShieldAlert', isEmergencyEligible: false, isApartmentEligible: true, displayOrder: 8 },
  { id: 'cat-garden', name: 'Gardening', code: 'gardening', description: 'Lawn mowing, balcony plants, pruning, and organic manure', icon: 'Trees', isEmergencyEligible: false, isApartmentEligible: true, displayOrder: 9 }
];

export const initialServices: ServiceItem[] = [
  {
    id: 'srv-plumb-pipe',
    categoryId: 'cat-plumb',
    name: 'Pipe Leakage & Tap Repair',
    description: 'Diagnosis and repair of leaking pipes, angle valves, taps, flush tanks, and drain traps.',
    budgetPrice: 199,
    standardPrice: 349,
    premiumPrice: 599,
    estimatedDurationMins: 45,
    inclusions: 'Leakage detection, washer/seal replacement, silicone seal, 30-day warranty',
    exclusions: 'Spare parts and heavy piping replacement extra at MRP',
    isEmergencySupported: true,
    emergencySurcharge: 99
  },
  {
    id: 'srv-plumb-bath',
    categoryId: 'cat-plumb',
    name: 'Bathroom Fittings & Shower Install',
    description: 'Installation or replacement of shower, mixer taps, jet spray, and washbasin.',
    budgetPrice: 249,
    standardPrice: 399,
    premiumPrice: 649,
    estimatedDurationMins: 60,
    inclusions: 'Complete fitting, pressure check, sealant waterproofing',
    exclusions: 'Taps and fixtures cost',
    isEmergencySupported: false,
    emergencySurcharge: 0
  },
  {
    id: 'srv-plumb-tank',
    categoryId: 'cat-plumb',
    name: 'Water Tank & Sump Cleaning',
    description: 'Deep mechanical and UV sterilization of overhead tanks and underground sumps.',
    budgetPrice: 499,
    standardPrice: 799,
    premiumPrice: 1199,
    estimatedDurationMins: 120,
    inclusions: 'Sludge removal, high pressure wash, vacuuming, antibacterial treatment',
    exclusions: 'Plumbing leak fixes inside sump',
    isEmergencySupported: false,
    emergencySurcharge: 0
  },
  {
    id: 'srv-elec-mcb',
    categoryId: 'cat-elec',
    name: 'Switchboard & MCB Fuse Repair',
    description: 'Fixing tripped circuit breakers, burnt switches, sparking sockets, and wiring shorts.',
    budgetPrice: 199,
    standardPrice: 329,
    premiumPrice: 549,
    estimatedDurationMins: 45,
    inclusions: 'Diagnosis, connection tightening, switch replacement labour',
    exclusions: 'Replacement MCB or modular switch parts',
    isEmergencySupported: true,
    emergencySurcharge: 99
  },
  {
    id: 'srv-elec-fan',
    categoryId: 'cat-elec',
    name: 'Ceiling Fan & Light Installation',
    description: 'Mounting ceiling fans, downlights, chandeliers, and exhaust fans with regulator check.',
    budgetPrice: 149,
    standardPrice: 249,
    premiumPrice: 449,
    estimatedDurationMins: 30,
    inclusions: 'Secure hook mounting, wiring termination, balance test',
    exclusions: 'Civil core drilling if needed',
    isEmergencySupported: false,
    emergencySurcharge: 0
  },
  {
    id: 'srv-elec-inverter',
    categoryId: 'cat-elec',
    name: 'Inverter & Battery Wiring Check',
    description: 'Backup inverter system diagnostics, battery distilled water top-up, wiring safety check.',
    budgetPrice: 299,
    standardPrice: 449,
    premiumPrice: 699,
    estimatedDurationMins: 60,
    inclusions: 'Terminal cleaning, voltage check, load calculation',
    exclusions: 'New battery or inverter unit',
    isEmergencySupported: true,
    emergencySurcharge: 120
  },
  {
    id: 'srv-clean-deep',
    categoryId: 'cat-clean',
    name: 'Full House Deep Cleaning',
    description: 'Comprehensive deep cleaning of 2BHK/3BHK apartments using eco-friendly solutions.',
    budgetPrice: 999,
    standardPrice: 1599,
    premiumPrice: 2499,
    estimatedDurationMins: 240,
    inclusions: 'Floor scrubbing, cobweb removal, windows, balcony, kitchen degreasing',
    exclusions: 'Wall stain repainting',
    isEmergencySupported: false,
    emergencySurcharge: 0
  },
  {
    id: 'srv-ac-service',
    categoryId: 'cat-ac',
    name: 'AC Jet Foam Servicing',
    description: 'High-pressure water jet cleaning of indoor and outdoor coils, drain pipe clearing.',
    budgetPrice: 349,
    standardPrice: 499,
    premiumPrice: 799,
    estimatedDurationMins: 60,
    inclusions: 'Filter cleaning, cooling coil jet wash, blower cleaning, gas pressure test',
    exclusions: 'Freon gas refilling',
    isEmergencySupported: true,
    emergencySurcharge: 120
  },
  {
    id: 'srv-carp-lock',
    categoryId: 'cat-carp',
    name: 'Door Lock & Latch Emergency Repair',
    description: 'Fixing jammed main door locks, mortise lock installation, handle replacement.',
    budgetPrice: 249,
    standardPrice: 399,
    premiumPrice: 649,
    estimatedDurationMins: 45,
    inclusions: 'Lock dismantling, realignment, lubrication, cylinder replacement labour',
    exclusions: 'New lock hardware',
    isEmergencySupported: true,
    emergencySurcharge: 120
  }
];

export const initialUsers: User[] = [
  {
    id: 'usr-customer-1',
    name: 'Abinesh Gokul',
    email: 'customer@coserve.demo',
    phone: '+91 98400 11111',
    passwordHash: 'Demo@123',
    role: 'customer',
    preferredLanguage: 'en',
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'usr-worker-ravi',
    name: 'Ravi Kumar',
    email: 'worker@coserve.demo',
    phone: '+91 98400 22222',
    passwordHash: 'Demo@123',
    role: 'worker',
    preferredLanguage: 'en',
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'usr-coop-admin',
    name: 'K. Sundaram (Society Secretary)',
    email: 'cooperative@coserve.demo',
    phone: '+91 98400 33333',
    passwordHash: 'Demo@123',
    role: 'cooperative_admin',
    preferredLanguage: 'en',
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'usr-apt-admin',
    name: 'Rajesh Balaji (Green Valley Apt RWA)',
    email: 'apartment@coserve.demo',
    phone: '+91 98400 44444',
    passwordHash: 'Demo@123',
    role: 'apartment_admin',
    preferredLanguage: 'en',
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'usr-platform-admin',
    name: 'Central Operations Admin',
    email: 'admin@coserve.demo',
    phone: '+91 98400 55555',
    passwordHash: 'Demo@123',
    role: 'platform_admin',
    preferredLanguage: 'en',
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z'
  }
];

export const initialCustomers: Customer[] = [
  {
    id: 'cust-1',
    userId: 'usr-customer-1',
    name: 'Abinesh Gokul',
    phone: '+91 98400 11111',
    email: 'customer@coserve.demo',
    defaultAddress: 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai 600127',
    latitude: 12.8594,
    longitude: 80.1706,
    locationId: 'loc-ponmar',
    isApartmentResident: true,
    apartmentName: 'Green Valley Apartments',
    apartmentBlock: 'Block B',
    flatNumber: '402',
    totalBookings: 6,
    rewardPoints: 240
  }
];

export const initialWorkers: Worker[] = [
  {
    id: 'wrk-ravi',
    userId: 'usr-worker-ravi',
    name: 'Ravi Kumar',
    phone: '+91 98400 22222',
    email: 'worker@coserve.demo',
    cooperativeId: 'coop-ponmar',
    cooperativeName: 'Ponmar Labour & Artisan Cooperative Society Ltd.',
    providerType: 'cooperative',
    serviceCategoryId: 'cat-plumb',
    categoryName: 'Plumbing',
    experienceYears: 8,
    apartmentJobsCount: 142,
    totalJobsCompleted: 248,
    rating: 4.88,
    totalReviews: 86,
    baseRate: 199,
    verificationStatus: 'verified',
    isOnline: true,
    isAvailable: true,
    currentLatitude: 12.8620,
    currentLongitude: 80.1740,
    responseTimeMinutes: 12,
    bio: 'Certified ITI Plumber with Ponmar Cooperative. Specializes in concealed pipe leak detection, RO connection, and bathroom fixture servicing. High trust, transparent pricing.',
    skills: ['Pipe Leak Repair', 'Tap & Mixer Valve Servicing', 'Overhead Tank Connection', 'Emergency Water Leakage'],
    certificates: [
      { title: 'ITI Plumber National Trade Certificate', issuingBody: 'NCVT', year: 2017 },
      { title: 'Labour Cooperative Society Skill Accreditation', issuingBody: 'Ponmar Cooperative Society Ltd.', year: 2021 }
    ],
    welfareBalance: 12450,
    insuranceActive: true
  },
  {
    id: 'wrk-arun',
    userId: 'usr-worker-arun',
    name: 'Arunachalam S.',
    phone: '+91 98400 22223',
    email: 'arun.worker@coserve.demo',
    cooperativeId: 'coop-medavakkam',
    cooperativeName: 'Medavakkam Cooperative Home Services Guild',
    providerType: 'apartment_specialist',
    serviceCategoryId: 'cat-plumb',
    categoryName: 'Plumbing',
    experienceYears: 10,
    apartmentJobsCount: 320,
    totalJobsCompleted: 480,
    rating: 4.92,
    totalReviews: 194,
    baseRate: 249,
    verificationStatus: 'verified',
    isOnline: true,
    isAvailable: true,
    currentLatitude: 12.8710,
    currentLongitude: 80.1820,
    responseTimeMinutes: 15,
    bio: 'Master Apartment Plumber with over 320 apartment jobs in OMR & Medavakkam. Expert in vertical riser shafts, PRV valves, pressure pumps, and water meter testing.',
    skills: ['Apartment Shaft Plumbing', 'Pressure Pump Calibration', 'Multi-Floor Drainage Clearing', 'Water Leakage Detection'],
    certificates: [
      { title: 'Advanced High-Rise Plumbing Certification', issuingBody: 'Indian Plumbing Association', year: 2019 }
    ],
    welfareBalance: 22100,
    insuranceActive: true
  },
  {
    id: 'wrk-kumar',
    userId: 'usr-worker-kumar',
    name: 'Kumaravel P.',
    phone: '+91 98400 22224',
    email: 'kumar.worker@coserve.demo',
    cooperativeId: 'coop-tambaram',
    cooperativeName: 'Tambaram Industrial & Municipal Service Cooperative',
    providerType: 'independent',
    serviceCategoryId: 'cat-plumb',
    categoryName: 'Plumbing',
    experienceYears: 6,
    apartmentJobsCount: 95,
    totalJobsCompleted: 180,
    rating: 4.75,
    totalReviews: 54,
    baseRate: 199,
    verificationStatus: 'verified',
    isOnline: true,
    isAvailable: true,
    currentLatitude: 12.8550,
    currentLongitude: 80.1650,
    responseTimeMinutes: 18,
    bio: 'Local Ponmar area independent plumbing technician. Flexible timings, prompt service, and affordable middle-class household solutions.',
    skills: ['Geyser Plumbing Connection', 'Drain Block Removal', 'Kitchen Sink Trap Fix'],
    certificates: [
      { title: 'Vocational Plumbing Certificate', issuingBody: 'Chennai Polytechnic', year: 2018 }
    ],
    welfareBalance: 9800,
    insuranceActive: true
  },
  {
    id: 'wrk-murugan',
    userId: 'usr-worker-murugan',
    name: 'Muruganandam K.',
    phone: '+91 98400 22225',
    email: 'murugan.worker@coserve.demo',
    cooperativeId: 'coop-ponmar',
    cooperativeName: 'Ponmar Labour & Artisan Cooperative Society Ltd.',
    providerType: 'cooperative',
    serviceCategoryId: 'cat-elec',
    categoryName: 'Electrical',
    experienceYears: 9,
    apartmentJobsCount: 210,
    totalJobsCompleted: 360,
    rating: 4.85,
    totalReviews: 122,
    baseRate: 199,
    verificationStatus: 'verified',
    isOnline: true,
    isAvailable: true,
    currentLatitude: 12.8640,
    currentLongitude: 80.1710,
    responseTimeMinutes: 10,
    bio: 'Licensed Wireman Grade B. Ponmar Labour Society member. Specializes in 3-phase load balance, MCB rewiring, inverter setup, and emergency power failure fixes.',
    skills: ['MCB Short Circuit Repair', 'Inverter System Diagnostics', '3-Phase Phase Shifting', 'Ceiling Fan Rewiring'],
    certificates: [
      { title: 'Tamil Nadu Electrical Licensing Board - "B" Wireman', issuingBody: 'TN Electrical Inspectorate', year: 2016 }
    ],
    welfareBalance: 16800,
    insuranceActive: true
  },
  {
    id: 'wrk-lakshmi',
    userId: 'usr-worker-lakshmi',
    name: 'Lakshmi Priya',
    phone: '+91 98400 22226',
    email: 'lakshmi.worker@coserve.demo',
    cooperativeId: 'coop-medavakkam',
    cooperativeName: 'Medavakkam Cooperative Home Services Guild',
    providerType: 'apartment_specialist',
    serviceCategoryId: 'cat-clean',
    categoryName: 'Home Cleaning',
    experienceYears: 7,
    apartmentJobsCount: 280,
    totalJobsCompleted: 410,
    rating: 4.90,
    totalReviews: 160,
    baseRate: 299,
    verificationStatus: 'verified',
    isOnline: true,
    isAvailable: true,
    currentLatitude: 12.8680,
    currentLongitude: 80.1790,
    responseTimeMinutes: 20,
    bio: 'Lead supervisor for Apartment Deep Cleaning Guild. Uses high-efficiency non-toxic sanitization, steam cleaners, and tile scrubbing equipment.',
    skills: ['Kitchen Degreasing', 'Bathroom Hard Water Descaling', 'Sofa Fabric Sanitization', 'Balcony Pressure Wash'],
    certificates: [
      { title: 'Professional Sanitation Standards Certification', issuingBody: 'Skill India', year: 2019 }
    ],
    welfareBalance: 14300,
    insuranceActive: true
  },
  {
    id: 'wrk-shankar',
    userId: 'usr-worker-shankar',
    name: 'Shankar Narayanan',
    phone: '+91 98400 22227',
    email: 'shankar.worker@coserve.demo',
    cooperativeId: 'coop-tambaram',
    cooperativeName: 'Tambaram Industrial & Municipal Service Cooperative',
    providerType: 'premium',
    serviceCategoryId: 'cat-ac',
    categoryName: 'AC Repair & Service',
    experienceYears: 12,
    apartmentJobsCount: 410,
    totalJobsCompleted: 590,
    rating: 4.95,
    totalReviews: 240,
    baseRate: 349,
    verificationStatus: 'verified',
    isOnline: true,
    isAvailable: true,
    currentLatitude: 12.8750,
    currentLongitude: 80.1850,
    responseTimeMinutes: 15,
    bio: 'Senior HVAC & inverter AC technician with 12 years of specialized experience. Daikin, Voltas, and LG certified. Quick diagnosis and transparent pricing.',
    skills: ['AC Jet Foam Servicing', 'Gas Leakage Brazing', 'Inverter PCB Board Diagnostics', 'Compressor Capacitor Replacement'],
    certificates: [
      { title: 'Master HVAC Technician Certification', issuingBody: 'Air Conditioning Guild', year: 2014 }
    ],
    welfareBalance: 28400,
    insuranceActive: true
  }
];

export const initialBookings: Booking[] = [
  {
    id: 'bk-demo-active',
    bookingReference: 'CS-2026-9812',
    customerId: 'cust-1',
    customerName: 'Abinesh Gokul',
    customerPhone: '+91 98400 11111',
    workerId: 'wrk-ravi',
    workerName: 'Ravi Kumar',
    workerPhone: '+91 98400 22222',
    serviceId: 'srv-plumb-pipe',
    serviceName: 'Pipe Leakage & Tap Repair',
    cooperativeId: 'coop-ponmar',
    cooperativeName: 'Ponmar Labour & Artisan Cooperative Society Ltd.',
    providerType: 'cooperative',
    tier: 'budget',
    status: 'worker_on_way',
    isEmergency: false,
    isApartment: true,
    apartmentDetails: 'Green Valley Apartments, Block B, Flat 402',
    serviceAddress: 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai 600127',
    latitude: 12.8594,
    longitude: 80.1706,
    scheduledDate: new Date().toISOString().split('T')[0],
    scheduledTime: '10:30 AM',
    problemDescription: 'Kitchen sink cold water pipe leaking near angle stopcock valve.',
    basePrice: 199,
    travelCharge: 30,
    emergencyCharge: 0,
    additionalCharge: 0,
    discountAmount: 0,
    totalAmount: 229,
    workerPayout: 195,
    cooperativeContribution: 24,
    platformFee: 10,
    arrivalOtp: '4829',
    completionOtp: '8192',
    arrivalOtpVerified: false,
    completionOtpVerified: false,
    workerLatitude: 12.8615,
    workerLongitude: 80.1728,
    etaMinutes: 8,
    createdAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'bk-demo-completed',
    bookingReference: 'CS-2026-9401',
    customerId: 'cust-1',
    customerName: 'Abinesh Gokul',
    customerPhone: '+91 98400 11111',
    workerId: 'wrk-murugan',
    workerName: 'Muruganandam K.',
    workerPhone: '+91 98400 22225',
    serviceId: 'srv-elec-mcb',
    serviceName: 'Switchboard & MCB Fuse Repair',
    cooperativeId: 'coop-ponmar',
    cooperativeName: 'Ponmar Labour & Artisan Cooperative Society Ltd.',
    providerType: 'cooperative',
    tier: 'budget',
    status: 'completed',
    isEmergency: false,
    isApartment: true,
    apartmentDetails: 'Green Valley Apartments, Block B, Flat 402',
    serviceAddress: 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai 600127',
    latitude: 12.8594,
    longitude: 80.1706,
    scheduledDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    scheduledTime: '02:00 PM',
    problemDescription: 'Hall AC switch sparking and tripping main MCB breaker.',
    basePrice: 199,
    travelCharge: 30,
    emergencyCharge: 0,
    additionalCharge: 0,
    discountAmount: 0,
    totalAmount: 229,
    workerPayout: 195,
    cooperativeContribution: 24,
    platformFee: 10,
    arrivalOtp: '3142',
    completionOtp: '9012',
    arrivalOtpVerified: true,
    completionOtpVerified: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 45 * 60 * 1000).toISOString()
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: 'inv-9401',
    invoiceNumber: 'INV-CS-2026-9401',
    bookingId: 'bk-demo-completed',
    customerName: 'Abinesh Gokul',
    customerPhone: '+91 98400 11111',
    customerAddress: 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai 600127',
    workerName: 'Muruganandam K.',
    cooperativeName: 'Ponmar Labour & Artisan Cooperative Society Ltd.',
    serviceTitle: 'Switchboard & MCB Fuse Repair',
    baseCharge: 199,
    travelCharge: 30,
    additionalCharge: 0,
    emergencySurcharge: 0,
    welfareContribution: 24,
    grandTotal: 229,
    workerPayoutAmount: 195,
    paymentMode: 'Online UPI (GPay/PhonePe)',
    issuedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-9401',
    bookingId: 'bk-demo-completed',
    customerId: 'cust-1',
    customerName: 'Abinesh Gokul',
    workerId: 'wrk-murugan',
    overallRating: 5,
    professionalismRating: 5,
    punctualityRating: 5,
    pricingSatisfactionRating: 5,
    behaviorRating: 5,
    comment: 'Murugan came on time, quickly identified the burnt modular socket behind the switchboard, replaced it cleanly, and tested the circuit. Very reasonable charge of ₹229!',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'rev-9200',
    bookingId: 'bk-prev-1',
    customerId: 'cust-1',
    customerName: 'Sundar R.',
    workerId: 'wrk-ravi',
    overallRating: 5,
    professionalismRating: 5,
    punctualityRating: 4,
    pricingSatisfactionRating: 5,
    behaviorRating: 5,
    comment: 'Ravi fixed our bathroom tap leak within 25 minutes. No extra demand, fixed at exact quoted cooperative rate. Highly recommend.',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const initialComplaints: Complaint[] = [
  {
    id: 'cmp-101',
    ticketNumber: 'TKT-CS-7819',
    bookingId: 'bk-demo-completed',
    customerId: 'cust-1',
    customerName: 'Abinesh Gokul',
    workerId: 'wrk-murugan',
    category: 'pricing_issue',
    subject: 'Query regarding travel allowance receipt item',
    description: 'Wanted to verify if travel allowance of ₹30 goes 100% directly to the electrician. Support confirmed it goes directly into worker payout.',
    status: 'resolved',
    resolutionNotes: 'Explained cooperative fair wage breakdown where 100% of travel allowance is transferred directly to the technician.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const initialAssociations: ApartmentAssociation[] = [
  {
    id: 'assoc-greenvalley',
    userId: 'usr-apt-admin',
    societyName: 'Green Valley Residents Welfare Association',
    registrationCode: 'RWA/CHE/2019/112',
    address: 'Mambakkam High Road, Ponmar, Chennai 600127',
    locationId: 'loc-ponmar',
    totalBlocks: 4,
    totalFlats: 180,
    contactPerson: 'Rajesh Balaji (President)',
    contactPhone: '+91 98400 44444',
    isVerified: true
  }
];

export const initialGroupBookings: GroupBooking[] = [
  {
    id: 'gb-1',
    associationId: 'assoc-greenvalley',
    associationName: 'Green Valley Residents Welfare Association',
    serviceId: 'srv-ac-service',
    serviceName: 'AC Jet Foam Servicing',
    title: 'Pre-Summer AC Servicing Drive (Blocks A & B)',
    minHouseholds: 5,
    joinedHouseholds: 6,
    discountPerFlatPercentage: 15.0,
    scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'open'
  },
  {
    id: 'gb-2',
    associationId: 'assoc-greenvalley',
    associationName: 'Green Valley Residents Welfare Association',
    serviceId: 'srv-plumb-tank',
    serviceName: 'Water Tank & Sump Cleaning',
    title: 'Bi-Monthly Underground Sump & Overhead Tank Deep Clean',
    minHouseholds: 1,
    joinedHouseholds: 1,
    discountPerFlatPercentage: 10.0,
    scheduledDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'locked'
  }
];

export const initialDemandPredictions: DemandPrediction[] = [
  {
    id: 'dp-1',
    locationId: 'loc-ponmar',
    locationName: 'Ponmar',
    serviceCategoryId: 'cat-plumb',
    categoryName: 'Plumbing',
    predictedDate: new Date().toISOString().split('T')[0],
    timeWindow: '06:00 PM - 09:00 PM',
    demandLevel: 'HIGH',
    demandPercentageIncrease: 34.5,
    recommendedWorkers: 6,
    availableWorkers: 3,
    workerShortage: 3
  },
  {
    id: 'dp-2',
    locationId: 'loc-ponmar',
    locationName: 'Ponmar',
    serviceCategoryId: 'cat-elec',
    categoryName: 'Electrical',
    predictedDate: new Date().toISOString().split('T')[0],
    timeWindow: '06:00 PM - 09:00 PM',
    demandLevel: 'HIGH',
    demandPercentageIncrease: 28.0,
    recommendedWorkers: 5,
    availableWorkers: 2,
    workerShortage: 3
  },
  {
    id: 'dp-3',
    locationId: 'loc-medavakkam',
    locationName: 'Medavakkam',
    serviceCategoryId: 'cat-plumb',
    categoryName: 'Plumbing',
    predictedDate: new Date().toISOString().split('T')[0],
    timeWindow: '06:00 PM - 09:00 PM',
    demandLevel: 'MEDIUM',
    demandPercentageIncrease: 18.2,
    recommendedWorkers: 8,
    availableWorkers: 7,
    workerShortage: 1
  },
  {
    id: 'dp-4',
    locationId: 'loc-tambaram',
    locationName: 'Tambaram',
    serviceCategoryId: 'cat-clean',
    categoryName: 'Home Cleaning',
    predictedDate: new Date().toISOString().split('T')[0],
    timeWindow: '07:00 AM - 12:00 PM',
    demandLevel: 'HIGH',
    demandPercentageIncrease: 42.0,
    recommendedWorkers: 10,
    availableWorkers: 5,
    workerShortage: 5
  }
];

export const initialWorkforceAllocations: WorkforceAllocation[] = [
  {
    id: 'wa-1',
    cooperativeId: 'coop-ponmar',
    cooperativeName: 'Ponmar Labour & Artisan Cooperative Society Ltd.',
    sourceLocation: 'Tambaram Central Depot',
    targetLocation: 'Ponmar Residential Belt',
    serviceCategory: 'Plumbing',
    recommendedWorkerCount: 3,
    urgency: 'high',
    reason: 'Monsoon pipeline maintenance surge + apartment association service requests',
    status: 'suggested'
  },
  {
    id: 'wa-2',
    cooperativeId: 'coop-medavakkam',
    cooperativeName: 'Medavakkam Cooperative Home Services Guild',
    sourceLocation: 'Velachery West',
    targetLocation: 'Medavakkam Junction',
    serviceCategory: 'Electrical',
    recommendedWorkerCount: 2,
    urgency: 'normal',
    reason: 'Evening peak inverter and switchboard maintenance demand',
    status: 'deployed'
  }
];
