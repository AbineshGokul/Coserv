# CoServe REST API Specification

## Base URL
`/api`

## Authentication Endpoints
- `POST /api/auth/login` - Authenticate user, return JWT and user profile
- `POST /api/auth/register` - Create customer, worker, or apartment account
- `GET /api/auth/me` - Get currently authenticated session
- `POST /api/auth/switch-role` - Switch demo role dynamically for testing

## Services & Catalog
- `GET /api/services/categories` - List categories (Plumbing, Electrical, Cleaning, AC, etc.)
- `GET /api/services` - List all services with budget, standard, premium pricing tiers
- `GET /api/services/:id` - Detailed service specifications and inclusions
- `GET /api/locations` - Supported service locations (Ponmar, Medavakkam, Tambaram, etc.)

## Worker Discovery & Matching
- `GET /api/workers` - Query workers with filters (category, location, provider_type, budget)
- `GET /api/workers/:id` - Worker detailed profile, skills, certificates, welfare status
- `POST /api/matching/recommend` - Smart Matching Engine top-5 recommendation
- `POST /api/matching/compare` - Compare 2-3 workers side-by-side on rating, experience, distance, price

## Bookings & Emergency
- `POST /api/bookings` - Create service booking (standard or apartment)
- `GET /api/bookings` - List user's bookings (upcoming, active, completed)
- `GET /api/bookings/:id` - Detailed booking status, arrival/completion OTP, worker location
- `POST /api/bookings/:id/status` - Transition booking status (accept, on_way, start, complete, cancel)
- `POST /api/bookings/:id/verify-arrival-otp` - Verify 4-digit arrival OTP
- `POST /api/bookings/:id/verify-completion-otp` - Verify 4-digit completion OTP
- `POST /api/emergency/dispatch` - Instant emergency dispatch to nearest verified worker

## Payments & Invoices
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment and generate digital invoice
- `GET /api/invoices/:bookingId` - Fetch itemized transparent invoice

## Reviews & Complaints
- `POST /api/reviews` - Submit review across 5 dimensions (Quality, Punctuality, Pricing, Behavior, Overall)
- `GET /api/reviews/worker/:workerId` - List worker reviews
- `POST /api/complaints` - Raise customer support ticket
- `GET /api/complaints` - List complaints

## Apartment & Cooperative Management
- `GET /api/apartments/associations` - List apartment associations
- `POST /api/apartments/group-booking` - Create bulk maintenance request for society
- `GET /api/cooperatives/:id/stats` - Society workers, jobs, welfare pool, insurance claims
- `GET /api/admin/dashboard` - Platform overview metrics, revenue, active workers, emergency logs
- `GET /api/ai/demand-forecast` - AI demand forecasting, heatmaps, workforce allocations
- `POST /api/ai/diagnose-issue` - Gemini API natural language problem diagnosis
