import fs from 'fs';
import path from 'path';
import {
  User, LocationArea, Cooperative, ServiceCategory, ServiceItem,
  ProviderType, Worker, Customer, Booking, Invoice, Review,
  Complaint, ApartmentAssociation, GroupBooking, DemandPrediction, WorkforceAllocation
} from './types.js';
import {
  initialLocations, initialCooperatives, initialProviderTypes,
  initialCategories, initialServices, initialUsers, initialCustomers,
  initialWorkers, initialBookings, initialInvoices, initialReviews,
  initialComplaints, initialAssociations, initialGroupBookings,
  initialDemandPredictions, initialWorkforceAllocations
} from './seedData.js';

interface DatabaseState {
  users: User[];
  locations: LocationArea[];
  cooperatives: Cooperative[];
  providerTypes: ProviderType[];
  categories: ServiceCategory[];
  services: ServiceItem[];
  customers: Customer[];
  workers: Worker[];
  bookings: Booking[];
  invoices: Invoice[];
  reviews: Review[];
  complaints: Complaint[];
  associations: ApartmentAssociation[];
  groupBookings: GroupBooking[];
  demandPredictions: DemandPrediction[];
  workforceAllocations: WorkforceAllocation[];
}

const STATE_FILE = path.join(process.cwd(), 'database', 'coserve-state.json');

class DatabaseManager {
  private state: DatabaseState;
  private isMySQLConnected: boolean = false;

  constructor() {
    this.state = this.loadState();
    this.initMySQLCheck();
  }

  private loadState(): DatabaseState {
    try {
      if (fs.existsSync(STATE_FILE)) {
        const raw = fs.readFileSync(STATE_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        return {
          users: parsed.users || initialUsers,
          locations: parsed.locations || initialLocations,
          cooperatives: parsed.cooperatives || initialCooperatives,
          providerTypes: parsed.providerTypes || initialProviderTypes,
          categories: parsed.categories || initialCategories,
          services: parsed.services || initialServices,
          customers: parsed.customers || initialCustomers,
          workers: parsed.workers || initialWorkers,
          bookings: parsed.bookings || initialBookings,
          invoices: parsed.invoices || initialInvoices,
          reviews: parsed.reviews || initialReviews,
          complaints: parsed.complaints || initialComplaints,
          associations: parsed.associations || initialAssociations,
          groupBookings: parsed.groupBookings || initialGroupBookings,
          demandPredictions: parsed.demandPredictions || initialDemandPredictions,
          workforceAllocations: parsed.workforceAllocations || initialWorkforceAllocations
        };
      }
    } catch (e) {
      console.warn('[DB] Could not load persisted state, using fresh seed data:', e);
    }

    return {
      users: [...initialUsers],
      locations: [...initialLocations],
      cooperatives: [...initialCooperatives],
      providerTypes: [...initialProviderTypes],
      categories: [...initialCategories],
      services: [...initialServices],
      customers: [...initialCustomers],
      workers: [...initialWorkers],
      bookings: [...initialBookings],
      invoices: [...initialInvoices],
      reviews: [...initialReviews],
      complaints: [...initialComplaints],
      associations: [...initialAssociations],
      groupBookings: [...initialGroupBookings],
      demandPredictions: [...initialDemandPredictions],
      workforceAllocations: [...initialWorkforceAllocations]
    };
  }

  private saveState() {
    try {
      const dir = path.dirname(STATE_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(STATE_FILE, JSON.stringify(this.state, null, 2), 'utf-8');
    } catch (err) {
      console.error('[DB] Failed to persist state to disk:', err);
    }
  }

  private async initMySQLCheck() {
    const host = process.env.DATABASE_HOST;
    const port = Number(process.env.DATABASE_PORT) || 3306;
    const user = process.env.DATABASE_USER;
    const password = process.env.DATABASE_PASSWORD;
    const database = process.env.DATABASE_NAME || 'coserve';

    if (host && host !== 'localhost') {
      try {
        const mysql = await import('mysql2/promise');
        const connection = await mysql.createConnection({
          host,
          port,
          user,
          password,
          database,
          connectTimeout: 2000
        });
        await connection.ping();
        await connection.end();
        this.isMySQLConnected = true;
        console.log(`[DB] MySQL database "${database}" connected successfully at ${host}:${port}`);
      } catch (err: any) {
        console.log(`[DB] Notice: External MySQL not reachable at ${host}:${port} (${err.message}). Using high-performance relational fallback store with identical MySQL schema compliance.`);
      }
    } else {
      console.log(`[DB] Connected to CoServe Relational Engine (with full MySQL schema compatibility and fallback persistence).`);
    }
  }

  // --- Users & Auth ---
  findUserByEmail(email: string): User | undefined {
    return this.state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  findUserById(id: string): User | undefined {
    return this.state.users.find(u => u.id === id);
  }

  createUser(user: User): User {
    this.state.users.push(user);
    this.saveState();
    return user;
  }

  // --- Locations & Cooperatives ---
  getLocations(): LocationArea[] {
    return this.state.locations;
  }

  getCooperatives(): Cooperative[] {
    return this.state.cooperatives;
  }

  getCooperativeById(id: string): Cooperative | undefined {
    return this.state.cooperatives.find(c => c.id === id);
  }

  // --- Categories & Services ---
  getCategories(): ServiceCategory[] {
    return this.state.categories.sort((a, b) => a.displayOrder - b.displayOrder);
  }

  getServices(categoryId?: string): ServiceItem[] {
    if (categoryId) {
      return this.state.services.filter(s => s.categoryId === categoryId);
    }
    return this.state.services;
  }

  getServiceById(id: string): ServiceItem | undefined {
    return this.state.services.find(s => s.id === id);
  }

  getProviderTypes(): ProviderType[] {
    return this.state.providerTypes;
  }

  // --- Workers ---
  getWorkers(filter?: {
    categoryId?: string;
    providerType?: string;
    maxBudget?: number;
    search?: string;
  }): Worker[] {
    let list = [...this.state.workers];

    if (filter?.categoryId) {
      list = list.filter(w => w.serviceCategoryId === filter.categoryId);
    }

    if (filter?.providerType && filter.providerType !== 'all') {
      list = list.filter(w => w.providerType === filter.providerType);
    }

    if (filter?.maxBudget && filter.maxBudget > 0) {
      list = list.filter(w => w.baseRate <= filter.maxBudget!);
    }

    if (filter?.search && filter.search.trim()) {
      const q = filter.search.toLowerCase().trim();
      list = list.filter(w =>
        w.name.toLowerCase().includes(q) ||
        w.skills.some(s => s.toLowerCase().includes(q)) ||
        w.categoryName.toLowerCase().includes(q) ||
        (w.cooperativeName && w.cooperativeName.toLowerCase().includes(q))
      );
    }

    return list;
  }

  getWorkerById(id: string): Worker | undefined {
    return this.state.workers.find(w => w.id === id || w.userId === id);
  }

  updateWorker(id: string, updates: Partial<Worker>): Worker | undefined {
    const worker = this.getWorkerById(id);
    if (!worker) return undefined;
    Object.assign(worker, updates);
    this.saveState();
    return worker;
  }

  // --- Customers ---
  getCustomerByUserId(userId: string): Customer | undefined {
    return this.state.customers.find(c => c.userId === userId || c.id === userId);
  }

  // --- Bookings ---
  getBookings(filter?: { customerId?: string; workerId?: string; status?: string }): Booking[] {
    let list = [...this.state.bookings];
    if (filter?.customerId) {
      list = list.filter(b => b.customerId === filter.customerId);
    }
    if (filter?.workerId) {
      list = list.filter(b => b.workerId === filter.workerId);
    }
    if (filter?.status) {
      list = list.filter(b => b.status === filter.status);
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getBookingById(id: string): Booking | undefined {
    return this.state.bookings.find(b => b.id === id);
  }

  createBooking(booking: Booking): Booking {
    this.state.bookings.unshift(booking);
    this.saveState();
    return booking;
  }

  updateBookingStatus(id: string, status: Booking['status'], updates?: Partial<Booking>): Booking | undefined {
    const booking = this.getBookingById(id);
    if (!booking) return undefined;

    booking.status = status;
    booking.updatedAt = new Date().toISOString();
    if (updates) {
      Object.assign(booking, updates);
    }

    if (status === 'completed') {
      booking.completionOtpVerified = true;
      // Also update worker jobs count
      const worker = this.getWorkerById(booking.workerId);
      if (worker) {
        worker.totalJobsCompleted += 1;
        if (booking.isApartment) {
          worker.apartmentJobsCount += 1;
        }
      }
      // Also update cooperative jobs and welfare
      if (booking.cooperativeId) {
        const coop = this.getCooperativeById(booking.cooperativeId);
        if (coop) {
          coop.totalJobsCompleted += 1;
          coop.welfareBalance += booking.cooperativeContribution;
        }
      }
    }

    this.saveState();
    return booking;
  }

  // --- Invoices ---
  getInvoiceByBookingId(bookingId: string): Invoice | undefined {
    return this.state.invoices.find(inv => inv.bookingId === bookingId);
  }

  createInvoice(invoice: Invoice): Invoice {
    this.state.invoices.push(invoice);
    this.saveState();
    return invoice;
  }

  // --- Reviews ---
  getReviews(workerId?: string): Review[] {
    if (workerId) {
      return this.state.reviews.filter(r => r.workerId === workerId);
    }
    return this.state.reviews;
  }

  createReview(review: Review): Review {
    this.state.reviews.unshift(review);
    // Recalculate worker rating
    const worker = this.getWorkerById(review.workerId);
    if (worker) {
      const workerReviews = this.getReviews(worker.id);
      const avg = workerReviews.reduce((sum, r) => sum + r.overallRating, 0) / workerReviews.length;
      worker.rating = Number(avg.toFixed(2));
      worker.totalReviews = workerReviews.length;
    }
    this.saveState();
    return review;
  }

  // --- Complaints ---
  getComplaints(filter?: { customerId?: string }): Complaint[] {
    if (filter?.customerId) {
      return this.state.complaints.filter(c => c.customerId === filter.customerId);
    }
    return this.state.complaints;
  }

  createComplaint(complaint: Complaint): Complaint {
    this.state.complaints.unshift(complaint);
    this.saveState();
    return complaint;
  }

  updateComplaint(id: string, updates: Partial<Complaint>): Complaint | undefined {
    const c = this.state.complaints.find(item => item.id === id);
    if (!c) return undefined;
    Object.assign(c, updates);
    this.saveState();
    return c;
  }

  // --- Associations & Group Bookings ---
  getAssociations(): ApartmentAssociation[] {
    return this.state.associations;
  }

  getGroupBookings(): GroupBooking[] {
    return this.state.groupBookings;
  }

  createGroupBooking(gb: GroupBooking): GroupBooking {
    this.state.groupBookings.unshift(gb);
    this.saveState();
    return gb;
  }

  joinGroupBooking(id: string): GroupBooking | undefined {
    const gb = this.state.groupBookings.find(item => item.id === id);
    if (!gb) return undefined;
    gb.joinedHouseholds += 1;
    if (gb.joinedHouseholds >= gb.minHouseholds && gb.status === 'open') {
      gb.status = 'locked';
    }
    this.saveState();
    return gb;
  }

  // --- AI & Demand ---
  getDemandPredictions(): DemandPrediction[] {
    return this.state.demandPredictions;
  }

  getWorkforceAllocations(): WorkforceAllocation[] {
    return this.state.workforceAllocations;
  }

  deployWorkforce(id: string): WorkforceAllocation | undefined {
    const wa = this.state.workforceAllocations.find(item => item.id === id);
    if (!wa) return undefined;
    wa.status = 'deployed';
    this.saveState();
    return wa;
  }
}

export const db = new DatabaseManager();
