-- ========================================================
-- CoServe Database Schema
-- Cooperative Gig Services Platform for Household & Community Services
-- Target: MySQL 8.0+ / MariaDB 10.5+
-- ========================================================

CREATE DATABASE IF NOT EXISTS coserve CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE coserve;

-- 1. Users table (Multi-role authentication)
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('customer', 'worker', 'cooperative_admin', 'apartment_admin', 'platform_admin') NOT NULL DEFAULT 'customer',
    preferred_language VARCHAR(10) DEFAULT 'en',
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB;

-- 2. Locations (Hyperlocal service areas)
CREATE TABLE IF NOT EXISTS locations (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    radius_km DECIMAL(5, 2) DEFAULT 10.0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Federations (Labour Cooperative Apex Bodies)
CREATE TABLE IF NOT EXISTS federations (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    registration_no VARCHAR(100) NOT NULL UNIQUE,
    headquarters VARCHAR(150) NOT NULL,
    contact_person VARCHAR(100),
    contact_phone VARCHAR(20),
    contact_email VARCHAR(150),
    total_societies INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. Cooperatives (Local Labour Cooperative Societies)
CREATE TABLE IF NOT EXISTS cooperatives (
    id VARCHAR(36) PRIMARY KEY,
    federation_id VARCHAR(36),
    name VARCHAR(200) NOT NULL,
    society_reg_number VARCHAR(100) NOT NULL UNIQUE,
    location_id VARCHAR(36),
    address TEXT NOT NULL,
    welfare_fund_percentage DECIMAL(5, 2) DEFAULT 5.00,
    president_name VARCHAR(150),
    secretary_name VARCHAR(150),
    phone VARCHAR(20),
    email VARCHAR(150),
    bank_account_no VARCHAR(50),
    bank_ifsc VARCHAR(20),
    total_workers INT DEFAULT 0,
    total_jobs_completed INT DEFAULT 0,
    welfare_balance DECIMAL(12, 2) DEFAULT 0.00,
    is_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (federation_id) REFERENCES federations(id) ON DELETE SET NULL,
    FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 5. Customers
CREATE TABLE IF NOT EXISTS customers (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL UNIQUE,
    default_address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    location_id VARCHAR(36),
    is_apartment_resident BOOLEAN DEFAULT FALSE,
    apartment_name VARCHAR(150),
    apartment_block VARCHAR(50),
    flat_number VARCHAR(50),
    total_bookings INT DEFAULT 0,
    reward_points INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 6. Service Categories
CREATE TABLE IF NOT EXISTS service_categories (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(50),
    banner_image TEXT,
    is_emergency_eligible BOOLEAN DEFAULT FALSE,
    is_apartment_eligible BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 7. Services
CREATE TABLE IF NOT EXISTS services (
    id VARCHAR(36) PRIMARY KEY,
    category_id VARCHAR(36) NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    budget_price DECIMAL(10, 2) NOT NULL,
    standard_price DECIMAL(10, 2) NOT NULL,
    premium_price DECIMAL(10, 2) NOT NULL,
    estimated_duration_mins INT DEFAULT 60,
    inclusions TEXT,
    exclusions TEXT,
    is_emergency_supported BOOLEAN DEFAULT FALSE,
    emergency_surcharge DECIMAL(10, 2) DEFAULT 99.00,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES service_categories(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. Provider Types (Cooperative, Apartment, Independent, Premium)
CREATE TABLE IF NOT EXISTS provider_types (
    id VARCHAR(36) PRIMARY KEY,
    code ENUM('cooperative', 'apartment_specialist', 'independent', 'premium') NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    tagline VARCHAR(255),
    description TEXT,
    price_multiplier DECIMAL(4, 2) DEFAULT 1.00,
    badge_label VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB;

-- 9. Workers
CREATE TABLE IF NOT EXISTS workers (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL UNIQUE,
    cooperative_id VARCHAR(36),
    provider_type ENUM('cooperative', 'apartment_specialist', 'independent', 'premium') DEFAULT 'cooperative',
    service_category_id VARCHAR(36) NOT NULL,
    experience_years INT DEFAULT 1,
    apartment_jobs_count INT DEFAULT 0,
    total_jobs_completed INT DEFAULT 0,
    rating DECIMAL(3, 2) DEFAULT 5.00,
    total_reviews INT DEFAULT 0,
    base_rate DECIMAL(10, 2) NOT NULL,
    verification_status ENUM('pending', 'verified', 'rejected') DEFAULT 'verified',
    is_online BOOLEAN DEFAULT TRUE,
    is_available BOOLEAN DEFAULT TRUE,
    current_latitude DECIMAL(10, 8),
    current_longitude DECIMAL(11, 8),
    response_time_minutes INT DEFAULT 15,
    bio TEXT,
    bank_account_no VARCHAR(50),
    bank_ifsc VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (cooperative_id) REFERENCES cooperatives(id) ON DELETE SET NULL,
    FOREIGN KEY (service_category_id) REFERENCES service_categories(id)
) ENGINE=InnoDB;

-- 10. Worker Documents
CREATE TABLE IF NOT EXISTS worker_documents (
    id VARCHAR(36) PRIMARY KEY,
    worker_id VARCHAR(36) NOT NULL,
    doc_type ENUM('aadhaar', 'voter_id', 'pan', 'police_verification', 'coop_id') NOT NULL,
    doc_number VARCHAR(100) NOT NULL,
    file_url TEXT,
    is_verified BOOLEAN DEFAULT TRUE,
    verified_at TIMESTAMP,
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 11. Worker Skills
CREATE TABLE IF NOT EXISTS worker_skills (
    id VARCHAR(36) PRIMARY KEY,
    worker_id VARCHAR(36) NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    proficiency ENUM('beginner', 'intermediate', 'expert') DEFAULT 'expert',
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 12. Worker Certificates
CREATE TABLE IF NOT EXISTS worker_certificates (
    id VARCHAR(36) PRIMARY KEY,
    worker_id VARCHAR(36) NOT NULL,
    title VARCHAR(150) NOT NULL,
    issuing_body VARCHAR(150) NOT NULL,
    issue_year INT,
    certificate_url TEXT,
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 13. Cooperative Memberships
CREATE TABLE IF NOT EXISTS cooperative_members (
    id VARCHAR(36) PRIMARY KEY,
    cooperative_id VARCHAR(36) NOT NULL,
    worker_id VARCHAR(36) NOT NULL,
    membership_no VARCHAR(100) NOT NULL UNIQUE,
    joined_date DATE,
    shares_count INT DEFAULT 10,
    status ENUM('active', 'suspended', 'inactive') DEFAULT 'active',
    FOREIGN KEY (cooperative_id) REFERENCES cooperatives(id) ON DELETE CASCADE,
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 14. Apartment Associations & Profiles
CREATE TABLE IF NOT EXISTS apartment_associations (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    society_name VARCHAR(200) NOT NULL,
    registration_code VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    location_id VARCHAR(36),
    total_blocks INT DEFAULT 1,
    total_flats INT DEFAULT 50,
    contact_person VARCHAR(100),
    contact_phone VARCHAR(20),
    is_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS apartment_profiles (
    id VARCHAR(36) PRIMARY KEY,
    customer_id VARCHAR(36) NOT NULL,
    association_id VARCHAR(36),
    building_name VARCHAR(150) NOT NULL,
    block_wing VARCHAR(50),
    floor_no INT,
    flat_no VARCHAR(50) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (association_id) REFERENCES apartment_associations(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 15. Bookings
CREATE TABLE IF NOT EXISTS bookings (
    id VARCHAR(36) PRIMARY KEY,
    booking_reference VARCHAR(20) NOT NULL UNIQUE,
    customer_id VARCHAR(36) NOT NULL,
    worker_id VARCHAR(36) NOT NULL,
    service_id VARCHAR(36) NOT NULL,
    cooperative_id VARCHAR(36),
    provider_type ENUM('cooperative', 'apartment_specialist', 'independent', 'premium') DEFAULT 'cooperative',
    tier ENUM('budget', 'standard', 'premium') DEFAULT 'budget',
    status ENUM('pending', 'confirmed', 'worker_accepted', 'worker_on_way', 'arrived', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    is_emergency BOOLEAN DEFAULT FALSE,
    is_apartment BOOLEAN DEFAULT FALSE,
    apartment_details TEXT,
    service_address TEXT NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    scheduled_date DATE NOT NULL,
    scheduled_time VARCHAR(50) NOT NULL,
    problem_description TEXT,
    problem_image_url TEXT,
    base_price DECIMAL(10, 2) NOT NULL,
    travel_charge DECIMAL(10, 2) DEFAULT 30.00,
    emergency_charge DECIMAL(10, 2) DEFAULT 0.00,
    additional_charge DECIMAL(10, 2) DEFAULT 0.00,
    discount_amount DECIMAL(10, 2) DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL,
    worker_payout DECIMAL(10, 2) NOT NULL,
    cooperative_contribution DECIMAL(10, 2) DEFAULT 0.00,
    platform_fee DECIMAL(10, 2) DEFAULT 0.00,
    arrival_otp VARCHAR(6),
    completion_otp VARCHAR(6),
    arrival_otp_verified BOOLEAN DEFAULT FALSE,
    completion_otp_verified BOOLEAN DEFAULT FALSE,
    worker_started_at TIMESTAMP NULL,
    worker_completed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (worker_id) REFERENCES workers(id),
    FOREIGN KEY (service_id) REFERENCES services(id),
    FOREIGN KEY (cooperative_id) REFERENCES cooperatives(id)
) ENGINE=InnoDB;

-- 16. Booking Status History
CREATE TABLE IF NOT EXISTS booking_status_history (
    id VARCHAR(36) PRIMARY KEY,
    booking_id VARCHAR(36) NOT NULL,
    previous_status VARCHAR(50),
    new_status VARCHAR(50) NOT NULL,
    notes TEXT,
    changed_by VARCHAR(36),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 17. Emergency Requests
CREATE TABLE IF NOT EXISTS emergency_requests (
    id VARCHAR(36) PRIMARY KEY,
    booking_id VARCHAR(36),
    customer_id VARCHAR(36) NOT NULL,
    emergency_type VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address TEXT NOT NULL,
    notes TEXT,
    assigned_worker_id VARCHAR(36),
    eta_minutes INT DEFAULT 12,
    status ENUM('searching', 'assigned', 'on_way', 'resolved', 'cancelled') DEFAULT 'searching',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (assigned_worker_id) REFERENCES workers(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 18. Payments & Transactions
CREATE TABLE IF NOT EXISTS payments (
    id VARCHAR(36) PRIMARY KEY,
    booking_id VARCHAR(36) NOT NULL UNIQUE,
    customer_id VARCHAR(36) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    payment_method ENUM('upi', 'card', 'netbanking', 'cash_after_service') DEFAULT 'upi',
    gateway_order_id VARCHAR(100),
    gateway_payment_id VARCHAR(100),
    payment_status ENUM('created', 'processing', 'completed', 'failed', 'refunded') DEFAULT 'completed',
    paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS transactions (
    id VARCHAR(36) PRIMARY KEY,
    payment_id VARCHAR(36),
    type ENUM('customer_payment', 'worker_payout', 'coop_welfare_credit', 'refund') NOT NULL,
    sender_id VARCHAR(36),
    recipient_id VARCHAR(36),
    amount DECIMAL(10, 2) NOT NULL,
    status ENUM('success', 'pending', 'failed') DEFAULT 'success',
    reference_no VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 19. Invoices
CREATE TABLE IF NOT EXISTS invoices (
    id VARCHAR(36) PRIMARY KEY,
    invoice_number VARCHAR(50) NOT NULL UNIQUE,
    booking_id VARCHAR(36) NOT NULL UNIQUE,
    customer_name VARCHAR(150) NOT NULL,
    customer_phone VARCHAR(20),
    customer_address TEXT,
    worker_name VARCHAR(150) NOT NULL,
    cooperative_name VARCHAR(200),
    service_title VARCHAR(150) NOT NULL,
    base_charge DECIMAL(10, 2) NOT NULL,
    travel_charge DECIMAL(10, 2) NOT NULL,
    additional_charge DECIMAL(10, 2) DEFAULT 0.00,
    emergency_surcharge DECIMAL(10, 2) DEFAULT 0.00,
    welfare_contribution DECIMAL(10, 2) NOT NULL,
    tax_amount DECIMAL(10, 2) DEFAULT 0.00,
    grand_total DECIMAL(10, 2) NOT NULL,
    worker_payout_amount DECIMAL(10, 2) NOT NULL,
    payment_mode VARCHAR(50) DEFAULT 'Online UPI',
    issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 20. Reviews & Ratings
CREATE TABLE IF NOT EXISTS reviews (
    id VARCHAR(36) PRIMARY KEY,
    booking_id VARCHAR(36) NOT NULL UNIQUE,
    customer_id VARCHAR(36) NOT NULL,
    worker_id VARCHAR(36) NOT NULL,
    overall_rating INT NOT NULL CHECK (overall_rating BETWEEN 1 AND 5),
    professionalism_rating INT CHECK (professionalism_rating BETWEEN 1 AND 5),
    punctuality_rating INT CHECK (punctuality_rating BETWEEN 1 AND 5),
    pricing_satisfaction_rating INT CHECK (pricing_satisfaction_rating BETWEEN 1 AND 5),
    behavior_rating INT CHECK (behavior_rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (worker_id) REFERENCES workers(id)
) ENGINE=InnoDB;

-- 21. Worker Earnings
CREATE TABLE IF NOT EXISTS worker_earnings (
    id VARCHAR(36) PRIMARY KEY,
    worker_id VARCHAR(36) NOT NULL,
    booking_id VARCHAR(36) NOT NULL,
    base_amount DECIMAL(10, 2) NOT NULL,
    skill_bonus DECIMAL(10, 2) DEFAULT 0.00,
    travel_allowance DECIMAL(10, 2) DEFAULT 30.00,
    emergency_bonus DECIMAL(10, 2) DEFAULT 0.00,
    coop_welfare_deduction DECIMAL(10, 2) DEFAULT 0.00,
    net_payout DECIMAL(10, 2) NOT NULL,
    payout_status ENUM('pending', 'settled') DEFAULT 'settled',
    settled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 22. Worker Welfare & Insurance
CREATE TABLE IF NOT EXISTS worker_welfare (
    id VARCHAR(36) PRIMARY KEY,
    worker_id VARCHAR(36) NOT NULL UNIQUE,
    cooperative_id VARCHAR(36),
    welfare_balance DECIMAL(12, 2) DEFAULT 0.00,
    total_contributions DECIMAL(12, 2) DEFAULT 0.00,
    training_modules_completed INT DEFAULT 0,
    emergency_aid_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE,
    FOREIGN KEY (cooperative_id) REFERENCES cooperatives(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS insurance (
    id VARCHAR(36) PRIMARY KEY,
    worker_id VARCHAR(36) NOT NULL UNIQUE,
    policy_number VARCHAR(100) NOT NULL UNIQUE,
    provider_name VARCHAR(150) DEFAULT 'Cooperative Labour Welfare Trust Insurance',
    policy_type VARCHAR(100) DEFAULT 'Group Personal Accident & Health',
    coverage_amount DECIMAL(12, 2) DEFAULT 200000.00,
    status ENUM('active', 'pending', 'expired') DEFAULT 'active',
    valid_from DATE NOT NULL,
    valid_until DATE NOT NULL,
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS insurance_claims (
    id VARCHAR(36) PRIMARY KEY,
    insurance_id VARCHAR(36) NOT NULL,
    worker_id VARCHAR(36) NOT NULL,
    claim_type VARCHAR(100) NOT NULL,
    claim_amount DECIMAL(10, 2) NOT NULL,
    description TEXT,
    status ENUM('submitted', 'under_review', 'approved', 'disbursed', 'rejected') DEFAULT 'submitted',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (insurance_id) REFERENCES insurance(id) ON DELETE CASCADE,
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 23. Subscriptions & Recurring Bookings
CREATE TABLE IF NOT EXISTS subscriptions (
    id VARCHAR(36) PRIMARY KEY,
    customer_id VARCHAR(36) NOT NULL,
    service_id VARCHAR(36) NOT NULL,
    frequency ENUM('weekly', 'biweekly', 'monthly', 'quarterly') NOT NULL,
    preferred_day_of_week VARCHAR(20),
    preferred_time_slot VARCHAR(50),
    status ENUM('active', 'paused', 'cancelled') DEFAULT 'active',
    discount_percentage DECIMAL(4, 2) DEFAULT 10.00,
    next_booking_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id)
) ENGINE=InnoDB;

-- 24. Apartment Group Bookings
CREATE TABLE IF NOT EXISTS group_bookings (
    id VARCHAR(36) PRIMARY KEY,
    association_id VARCHAR(36) NOT NULL,
    service_id VARCHAR(36) NOT NULL,
    title VARCHAR(150) NOT NULL,
    min_households INT DEFAULT 3,
    joined_households INT DEFAULT 1,
    discount_per_flat_percentage DECIMAL(4, 2) DEFAULT 15.00,
    scheduled_date DATE NOT NULL,
    status ENUM('open', 'locked', 'in_service', 'completed') DEFAULT 'open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (association_id) REFERENCES apartment_associations(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id)
) ENGINE=InnoDB;

-- 25. Complaints & Support
CREATE TABLE IF NOT EXISTS complaints (
    id VARCHAR(36) PRIMARY KEY,
    ticket_number VARCHAR(30) NOT NULL UNIQUE,
    booking_id VARCHAR(36),
    customer_id VARCHAR(36) NOT NULL,
    worker_id VARCHAR(36),
    category ENUM('service_quality', 'late_arrival', 'pricing_issue', 'worker_behavior', 'payment_issue', 'other') NOT NULL,
    subject VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('open', 'in_progress', 'resolved', 'rejected') DEFAULT 'open',
    resolution_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 26. Demand Forecasting & Analytics Records
CREATE TABLE IF NOT EXISTS demand_records (
    id VARCHAR(36) PRIMARY KEY,
    location_id VARCHAR(36) NOT NULL,
    service_category_id VARCHAR(36) NOT NULL,
    date DATE NOT NULL,
    hour_of_day INT NOT NULL,
    booking_count INT DEFAULT 0,
    emergency_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (location_id) REFERENCES locations(id),
    FOREIGN KEY (service_category_id) REFERENCES service_categories(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS demand_predictions (
    id VARCHAR(36) PRIMARY KEY,
    location_id VARCHAR(36) NOT NULL,
    service_category_id VARCHAR(36) NOT NULL,
    predicted_date DATE NOT NULL,
    time_window VARCHAR(50) NOT NULL,
    demand_level ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL,
    demand_percentage_increase DECIMAL(5, 2) DEFAULT 0.00,
    recommended_workers INT NOT NULL,
    available_workers INT NOT NULL,
    worker_shortage INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (location_id) REFERENCES locations(id),
    FOREIGN KEY (service_category_id) REFERENCES service_categories(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS workforce_allocations (
    id VARCHAR(36) PRIMARY KEY,
    cooperative_id VARCHAR(36) NOT NULL,
    source_location VARCHAR(100) NOT NULL,
    target_location VARCHAR(100) NOT NULL,
    service_category VARCHAR(100) NOT NULL,
    recommended_worker_count INT NOT NULL,
    urgency ENUM('normal', 'high', 'immediate') DEFAULT 'high',
    reason VARCHAR(255) NOT NULL,
    status ENUM('suggested', 'deployed', 'completed') DEFAULT 'suggested',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cooperative_id) REFERENCES cooperatives(id)
) ENGINE=InnoDB;

-- 27. Notifications
CREATE TABLE IF NOT EXISTS notifications (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('booking', 'emergency', 'payment', 'system', 'welfare') DEFAULT 'booking',
    link VARCHAR(255),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 28. Audit Logs
CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(36) PRIMARY KEY,
    actor_user_id VARCHAR(36),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id VARCHAR(50),
    ip_address VARCHAR(45),
    details TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
