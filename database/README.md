# CoServe Database Architecture

CoServe uses a normalized relational database schema designed for MySQL 8.0+ / MariaDB 10.5+ with dual-mode runtime execution:
1. **Direct MySQL Connection**: When `DATABASE_HOST` is accessible, CoServe connects via `mysql2/promise` pool.
2. **Embedded Relational Store**: For standalone development, previews, and zero-configuration setups, CoServe maintains an in-memory/JSON relational layer strictly mirroring the exact schema, constraints, and relationships.

## Key Schemas & Tables (36+ tables):
- **User & Access**: `users`, `customers`, `workers`, `cooperatives`, `federations`, `apartment_associations`, `cooperative_members`
- **Worker Credentials**: `worker_documents`, `worker_skills`, `worker_certificates`, `worker_locations`, `worker_availability`
- **Catalog & Pricing**: `service_categories`, `services`, `provider_types`, `locations`
- **Bookings & Emergency**: `bookings`, `booking_status_history`, `emergency_requests`, `group_bookings`, `subscriptions`
- **Financials & Welfare**: `payments`, `transactions`, `invoices`, `worker_earnings`, `worker_welfare`, `insurance`, `insurance_claims`
- **Feedback & Support**: `reviews`, `complaints`, `notifications`, `audit_logs`
- **AI & Analytics**: `demand_records`, `demand_predictions`, `workforce_allocations`

## Demo Accounts (Password: `Demo@123`)
- **Customer**: `customer@coserve.demo`
- **Worker**: `worker@coserve.demo`
- **Cooperative Admin**: `cooperative@coserve.demo`
- **Apartment Admin**: `apartment@coserve.demo`
- **Central Admin**: `admin@coserve.demo`
