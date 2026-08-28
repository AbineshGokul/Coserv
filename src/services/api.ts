import {
  ServiceCategory, ServiceItem, ProviderType, Worker, Booking,
  Invoice, Review, Complaint, ApartmentAssociation, GroupBooking,
  DemandPrediction, WorkforceAllocation, ProblemDiagnosis, LocationArea, UserSession
} from '../types/index.js';

const API_BASE = '/api';

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {})
    }
  });

  if (!res.ok) {
    let errorMsg = `API Error ${res.status}`;
    try {
      const errJson = await res.json();
      errorMsg = errJson.error || errJson.message || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }

  return res.json();
}

export const api = {
  // Auth
  login: (email: string, password?: string) =>
    request<{ token: string; user: UserSession }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),

  register: (data: { name: string; email: string; phone: string; password?: string; role?: string; preferredLanguage?: string }) =>
    request<{ token: string; user: UserSession }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  switchDemoRole: (role: string) =>
    request<{ token: string; user: UserSession }>('/auth/switch-demo-role', {
      method: 'POST',
      body: JSON.stringify({ role })
    }),

  // Catalog
  getCategories: () => request<ServiceCategory[]>('/services/categories'),
  getServices: (categoryId?: string) =>
    request<ServiceItem[]>(`/services/items${categoryId ? `?categoryId=${categoryId}` : ''}`),
  getServiceById: (id: string) => request<ServiceItem>(`/services/items/${id}`),
  getLocations: () => request<LocationArea[]>('/services/locations'),
  getProviderTypes: () => request<ProviderType[]>('/services/provider-types'),

  // Workers
  getWorkers: (params?: { categoryId?: string; providerType?: string; maxBudget?: number; search?: string }) => {
    const q = new URLSearchParams();
    if (params?.categoryId) q.append('categoryId', params.categoryId);
    if (params?.providerType) q.append('providerType', params.providerType);
    if (params?.maxBudget) q.append('maxBudget', params.maxBudget.toString());
    if (params?.search) q.append('search', params.search);
    return request<Worker[]>(`/workers?${q.toString()}`);
  },
  getWorkerById: (id: string) => request<Worker & { reviews: Review[] }>(`/workers/${id}`),
  toggleWorkerStatus: (id: string, isOnline?: boolean, isAvailable?: boolean) =>
    request<Worker>(`/workers/${id}/status`, {
      method: 'POST',
      body: JSON.stringify({ isOnline, isAvailable })
    }),
  getWorkerWelfare: (id: string) => request<any>(`/workers/${id}/welfare`),

  // Matching & Compare
  recommendWorkers: (criteria: any) =>
    request<{ recommendedWorkers: Worker[]; totalEvaluated: number }>('/matching/recommend', {
      method: 'POST',
      body: JSON.stringify(criteria)
    }),
  compareWorkers: (workerIds: string[]) =>
    request<{ workers: Worker[] }>('/matching/compare', {
      method: 'POST',
      body: JSON.stringify({ workerIds })
    }),

  // Bookings
  createBooking: (payload: any) =>
    request<{ booking: Booking; pricingBreakdown: any }>('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  getBookings: (params?: { customerId?: string; workerId?: string; status?: string }) => {
    const q = new URLSearchParams();
    if (params?.customerId) q.append('customerId', params.customerId);
    if (params?.workerId) q.append('workerId', params.workerId);
    if (params?.status) q.append('status', params.status);
    return request<Booking[]>(`/bookings?${q.toString()}`);
  },
  getBookingById: (id: string) => request<Booking>(`/bookings/${id}`),
  updateBookingStatus: (id: string, status: string) =>
    request<Booking>(`/bookings/${id}/status`, {
      method: 'POST',
      body: JSON.stringify({ status })
    }),
  verifyArrivalOtp: (id: string, otp: string) =>
    request<{ success: boolean; message: string; booking: Booking }>(`/bookings/${id}/verify-arrival-otp`, {
      method: 'POST',
      body: JSON.stringify({ otp })
    }),
  verifyCompletionOtp: (id: string, otp: string) =>
    request<{ success: boolean; message: string; booking: Booking }>(`/bookings/${id}/verify-completion-otp`, {
      method: 'POST',
      body: JSON.stringify({ otp })
    }),
  simulateWorkerLocation: (id: string) =>
    request<{ bookingId: string; workerLatitude: number; workerLongitude: number; etaMinutes: number; status: string }>(
      `/bookings/${id}/simulate-location`,
      { method: 'POST' }
    ),

  // Emergency
  dispatchEmergency: (payload: { emergencyType: string; latitude?: number; longitude?: number; address?: string; description?: string }) =>
    request<{ success: boolean; message: string; booking: Booking; assignedWorker: Worker; pricingBreakdown: any }>('/emergency/dispatch', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  // Payments & Invoices
  createPaymentOrder: (bookingId: string, amount?: number) =>
    request<any>('/payments/create-order', {
      method: 'POST',
      body: JSON.stringify({ bookingId, amount })
    }),
  verifyPayment: (payload: { bookingId: string; paymentId?: string; method?: string }) =>
    request<{ success: boolean; message: string; booking: Booking; invoice: Invoice }>('/payments/verify', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  getInvoice: (bookingId: string) => request<Invoice>(`/payments/invoices/${bookingId}`),

  // Reviews
  submitReview: (payload: any) =>
    request<Review>('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  getWorkerReviews: (workerId: string) => request<Review[]>(`/reviews/worker/${workerId}`),

  // Apartments
  getApartmentAssociations: () => request<ApartmentAssociation[]>('/apartments/associations'),
  getGroupBookings: () => request<GroupBooking[]>('/apartments/group-bookings'),
  createGroupBooking: (payload: any) =>
    request<GroupBooking>('/apartments/group-bookings', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  joinGroupBooking: (id: string) =>
    request<{ success: boolean; message: string; groupBooking: GroupBooking }>(`/apartments/group-bookings/${id}/join`, {
      method: 'POST'
    }),

  // Cooperatives
  getCooperatives: () => request<any[]>('/cooperatives'),
  getCooperativeStats: (id: string) => request<any>(`/cooperatives/${id}/stats`),

  // Admin & Analytics
  getAdminDashboard: () => request<any>('/admin/dashboard'),
  getAdminStats: () => request<any>('/admin/dashboard'),
  getComplaints: () => request<Complaint[]>('/admin/complaints'),
  submitComplaint: (payload: any) =>
    request<Complaint>('/admin/complaints', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  resolveComplaint: (id: string, resolutionNotes?: string) =>
    request<Complaint>(`/admin/complaints/${id}/resolve`, {
      method: 'POST',
      body: JSON.stringify({ resolutionNotes })
    }),

  // AI & Demand
  diagnoseProblem: (query: string) =>
    request<ProblemDiagnosis>('/ai/diagnose', {
      method: 'POST',
      body: JSON.stringify({ query })
    }),
  getDemandForecast: () => request<any>('/ai/demand-forecast'),
  getWorkforceAllocations: () => request<WorkforceAllocation[]>('/ai/workforce-allocations'),
  deployWorkforce: (id: string) =>
    request<{ success: boolean; message: string; allocation: WorkforceAllocation }>(`/ai/workforce-allocations/${id}/deploy`, {
      method: 'POST'
    })
};
