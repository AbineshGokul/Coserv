-- ========================================================
-- CoServe Database Seed Data
-- Seed data for realistic demonstration
-- Password for demo accounts: Demo@123 (bcrypt hash)
-- ========================================================

USE coserve;

-- 1. Locations
INSERT INTO locations (id, name, city, state, pincode, latitude, longitude, radius_km) VALUES
('loc-ponmar', 'Ponmar', 'Chennai', 'Tamil Nadu', '600127', 12.8594, 80.1706, 12.0),
('loc-medavakkam', 'Medavakkam', 'Chennai', 'Tamil Nadu', '600100', 12.9209, 80.1912, 10.0),
('loc-tambaram', 'Tambaram', 'Chennai', 'Tamil Nadu', '600045', 12.9249, 80.1000, 15.0),
('loc-sholinganallur', 'Sholinganallur', 'Chennai', 'Tamil Nadu', '600119', 12.9010, 80.2279, 12.0),
('loc-velachery', 'Velachery', 'Chennai', 'Tamil Nadu', '600042', 12.9815, 80.2180, 10.0);

-- 2. Federations
INSERT INTO federations (id, name, registration_no, headquarters, contact_person, contact_phone, contact_email, total_societies) VALUES
('fed-tn-chennai', 'Tamil Nadu State Labour Cooperative Federation (Chennai Chapter)', 'TNSLCF/CHE/2018/889', 'Guindy Industrial Estate, Chennai', 'Thiru. S. Rajendran', '+91 94441 23456', 'contact@tnlabourcoop.org', 14);

-- 3. Cooperatives
INSERT INTO cooperatives (id, federation_id, name, society_reg_number, location_id, address, welfare_fund_percentage, president_name, secretary_name, phone, email, total_workers, total_jobs_completed, welfare_balance) VALUES
('coop-ponmar', 'fed-tn-chennai', 'Ponmar Labour & Artisan Cooperative Society Ltd.', 'SOC/CHE/2021/412', 'loc-ponmar', '42, Mambakkam Main Road, Ponmar, Chennai 600127', 5.00, 'P. Selvam', 'M. Anbazhagan', '+91 98401 11223', 'ponmar.coop@coserve.org', 68, 1420, 185400.00),
('coop-medavakkam', 'fed-tn-chennai', 'Medavakkam Cooperative Home Services Guild', 'SOC/CHE/2020/388', 'loc-medavakkam', '18, Velachery Main Road, Medavakkam, Chennai 600100', 5.00, 'R. Natarajan', 'K. Sundaram', '+91 98402 33445', 'medavakkam.coop@coserve.org', 94, 2810, 320500.00),
('coop-tambaram', 'fed-tn-chennai', 'Tambaram Industrial & Municipal Service Cooperative', 'SOC/CHE/2019/271', 'loc-tambaram', '104, GST Road, Tambaram West, Chennai 600045', 5.00, 'G. Murugan', 'V. Kannan', '+91 98403 55667', 'tambaram.coop@coserve.org', 112, 3950, 442100.00);

-- 4. Provider Types
INSERT INTO provider_types (id, code, name, tagline, description, price_multiplier, badge_label) VALUES
('pt-coop', 'cooperative', 'Cooperative Professional', 'Verified cooperative worker • Affordable pricing • Local worker', 'Directly affiliated with government-registered labour cooperative societies. Affordable pricing, high trust, and 100% fair wages.', 1.00, 'Cooperative Verified'),
('pt-apt', 'apartment_specialist', 'Apartment Specialist', 'Expert in apartment plumbing, electrical & maintenance', 'Extensive experience in high-rise plumbing shafts, apartment distribution panels, common area systems, and association SOPs.', 1.15, 'Apartment Specialist'),
('pt-indep', 'independent', 'Independent Professional', 'Local verified technician • Flexible pricing', 'Vetted local neighborhood technician offering flexible scheduling for independent homes and villas.', 1.05, 'Local Professional'),
('pt-premium', 'premium', 'Premium Professional', '10+ years experience • Priority arrival • Guaranteed quality', 'Top-tier master craftsmen with over 10+ years experience, emergency priority response, and 60-day workmanship guarantee.', 1.40, 'Premium Master');

-- 5. Service Categories
INSERT INTO service_categories (id, name, code, description, icon, is_emergency_eligible, is_apartment_eligible, display_order) VALUES
('cat-plumb', 'Plumbing', 'plumbing', 'Pipes, taps, leakages, bathroom fittings, overhead tanks, and pumps', 'Wrench', TRUE, TRUE, 1),
('cat-elec', 'Electrical', 'electrical', 'Wiring, MCB tripping, lights, fans, inverters, and switchboards', 'Zap', TRUE, TRUE, 2),
('cat-clean', 'Home Cleaning', 'cleaning', 'Full house deep cleaning, kitchen, bathroom, and sofa sanitization', 'Sparkles', FALSE, TRUE, 3),
('cat-ac', 'AC Repair & Service', 'ac_repair', 'AC filter cleaning, gas recharge, cooling issues, and installation', 'Wind', TRUE, TRUE, 4),
('cat-carp', 'Carpentry', 'carpentry', 'Door locks, hinges, wooden repairs, modular kitchen fixes, furniture', 'Hammer', TRUE, TRUE, 5),
('cat-paint', 'Painting', 'painting', 'Interior touch-ups, waterproof coating, exterior and apartment painting', 'Paintbrush', FALSE, TRUE, 6),
('cat-appliance', 'Appliance Repair', 'appliance_repair', 'Washing machine, refrigerator, microwave, and water purifier service', 'Tv', TRUE, TRUE, 7),
('cat-pest', 'Pest Control', 'pest_control', 'Cockroach, termite, bed bug, and mosquito management', 'ShieldAlert', FALSE, TRUE, 8),
('cat-garden', 'Gardening', 'gardening', 'Lawn mowing, balcony plants, pruning, and organic manure application', 'Trees', FALSE, TRUE, 9);

-- 6. Services
INSERT INTO services (id, category_id, name, description, budget_price, standard_price, premium_price, estimated_duration_mins, inclusions, exclusions, is_emergency_supported, emergency_surcharge) VALUES
('srv-plumb-pipe', 'cat-plumb', 'Pipe Leakage & Tap Repair', 'Diagnosis and repair of leaking pipes, angle valves, taps, flush tanks, and drain traps.', 199.00, 349.00, 599.00, 45, 'Leakage detection, washer/seal replacement, silicone seal, 30-day warranty', 'Spare parts and heavy piping replacement extra at MRP', TRUE, 99.00),
('srv-plumb-bath', 'cat-plumb', 'Bathroom Fittings & Shower Install', 'Installation or replacement of shower, mixer taps, jet spray, and washbasin.', 249.00, 399.00, 649.00, 60, 'Complete fitting, pressure check, sealant waterproofing', 'Taps and fixtures cost', FALSE, 0.00),
('srv-plumb-tank', 'cat-plumb', 'Water Tank & Sump Cleaning', 'Deep mechanical and UV sterilization of overhead tanks and underground sumps.', 499.00, 799.00, 1199.00, 120, 'Sludge removal, high pressure wash, vacuuming, antibacterial treatment', 'Plumbing leak fixes inside sump', FALSE, 0.00),

('srv-elec-mcb', 'cat-elec', 'Switchboard & MCB Fuse Repair', 'Fixing tripped circuit breakers, burnt switches, sparking sockets, and wiring shorts.', 199.00, 329.00, 549.00, 45, 'Diagnosis, connection tightening, switch replacement labour', 'Replacement MCB or modular switch parts', TRUE, 99.00),
('srv-elec-fan', 'cat-elec', 'Ceiling Fan & Light Installation', 'Mounting ceiling fans, downlights, chandeliers, and exhaust fans with regulator check.', 149.00, 249.00, 449.00, 30, 'Secure hook mounting, wiring termination, balance test', 'Civil core drilling if needed', FALSE, 0.00),
('srv-elec-inverter', 'cat-elec', 'Inverter & Battery Wiring Check', 'Backup inverter system diagnostics, battery distilled water top-up, wiring safety check.', 299.00, 449.00, 699.00, 60, 'Terminal cleaning, voltage check, load calculation', 'New battery or inverter unit', TRUE, 120.00),

('srv-clean-deep', 'cat-clean', 'Full House Deep Cleaning', 'Comprehensive deep cleaning of 2BHK/3BHK apartments using eco-friendly solutions.', 999.00, 1599.00, 2499.00, 240, 'Floor scrubbing, cobweb removal, windows, balcony, kitchen degreasing', 'Wall stain repainting', FALSE, 0.00),
('srv-clean-bath', 'cat-clean', 'Intense Bathroom Stain Removal', 'Hard water scale removal, tile bleaching, commode sanitation, and mirror polishing.', 299.00, 449.00, 699.00, 60, 'Acid-safe descaling, tile scrubbing, exhaust cleaning', 'Regrouting tiles', FALSE, 0.00),

('srv-ac-service', 'cat-ac', 'AC Jet Foam Servicing', 'High-pressure water jet cleaning of indoor and outdoor coils, drain pipe clearing.', 349.00, 499.00, 799.00, 60, 'Filter cleaning, cooling coil jet wash, blower cleaning, gas pressure test', 'Freon gas refilling', TRUE, 120.00),
('srv-ac-repair', 'cat-ac', 'AC Cooling Breakdown & Gas Refill', 'Diagnosis of non-cooling, compressor tripping, sensor faults, or refrigerant leakage.', 499.00, 899.00, 1499.00, 90, 'Leakage brazing test, capacitor check, vacuum testing', 'Compressor replacement', TRUE, 149.00),

('srv-carp-lock', 'cat-carp', 'Door Lock & Latch Emergency Repair', 'Fixing jammed main door locks, mortise lock installation, handle replacement.', 249.00, 399.00, 649.00, 45, 'Lock dismantling, realignment, lubrication, cylinder replacement labour', 'New Godrej/Yale lock hardware', TRUE, 120.00),
('srv-carp-hinge', 'cat-carp', 'Furniture, Cupboard & Hinge Fixes', 'Repairing squeaky cupboard doors, loose hinges, drawer slides, and dining chairs.', 199.00, 329.00, 549.00, 45, 'Screw tightening, hinge realignment, wood adhesive fix', 'New hydraulic soft-close hinges', FALSE, 0.00);

-- 7. Users (Demo Accounts)
-- Password for all is Demo@123 (hashed)
INSERT INTO users (id, name, email, phone, password_hash, role, preferred_language) VALUES
('usr-customer-1', 'Abinesh Gokul', 'customer@coserve.demo', '+91 98400 11111', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'customer', 'en'),
('usr-worker-ravi', 'Ravi Kumar', 'worker@coserve.demo', '+91 98400 22222', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'worker', 'en'),
('usr-worker-arun', 'Arunachalam S.', 'arun.worker@coserve.demo', '+91 98400 22223', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'worker', 'ta'),
('usr-worker-kumar', 'Kumaravel P.', 'kumar.worker@coserve.demo', '+91 98400 22224', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'worker', 'en'),
('usr-worker-murugan', 'Muruganandam K.', 'murugan.worker@coserve.demo', '+91 98400 22225', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'worker', 'ta'),
('usr-worker-lakshmi', 'Lakshmi Priya', 'lakshmi.worker@coserve.demo', '+91 98400 22226', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'worker', 'ta'),
('usr-coop-admin', 'K. Sundaram (Society Secretary)', 'cooperative@coserve.demo', '+91 98400 33333', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'cooperative_admin', 'en'),
('usr-apt-admin', 'Rajesh Balaji (Green Valley Apt RWA)', 'apartment@coserve.demo', '+91 98400 44444', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'apartment_admin', 'en'),
('usr-platform-admin', 'CoServe Central Operations', 'admin@coserve.demo', '+91 98400 55555', '$2a$10$wE9L0ZgC9.6XFp5/cWzNkuX77J8m8yGq8eNqO0vE6o5U5g.8/N94K', 'platform_admin', 'en');

-- 8. Customers Profile
INSERT INTO customers (id, user_id, default_address, latitude, longitude, location_id, is_apartment_resident, apartment_name, apartment_block, flat_number, total_bookings, reward_points) VALUES
('cust-1', 'usr-customer-1', 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai 600127', 12.8594, 80.1706, 'loc-ponmar', TRUE, 'Green Valley Apartments', 'Block B', '402', 6, 240);

-- 9. Apartment Associations
INSERT INTO apartment_associations (id, user_id, society_name, registration_code, address, location_id, total_blocks, total_flats, contact_person, contact_phone) VALUES
('assoc-greenvalley', 'usr-apt-admin', 'Green Valley Residents Welfare Association', 'RWA/CHE/2019/112', 'Mambakkam High Road, Ponmar, Chennai 600127', 'loc-ponmar', 4, 180, 'Rajesh Balaji (President)', '+91 98400 44444');

-- 10. Workers Profile
INSERT INTO workers (id, user_id, cooperative_id, provider_type, service_category_id, experience_years, apartment_jobs_count, total_jobs_completed, rating, total_reviews, base_rate, verification_status, is_online, is_available, current_latitude, current_longitude, response_time_minutes, bio) VALUES
('wrk-ravi', 'usr-worker-ravi', 'coop-ponmar', 'cooperative', 'cat-plumb', 8, 142, 248, 4.88, 86, 199.00, 'verified', TRUE, TRUE, 12.8620, 80.1740, 12, 'Certified ITI Plumber with Ponmar Cooperative. Specializes in concealed pipe leak detection, RO connection, and bathroom fixture servicing. High trust, transparent pricing.'),
('wrk-arun', 'usr-worker-arun', 'coop-medavakkam', 'apartment_specialist', 'cat-plumb', 10, 320, 480, 4.92, 194, 249.00, 'verified', TRUE, TRUE, 12.8710, 80.1820, 15, 'Master Apartment Plumber with over 320 apartment jobs in OMR & Medavakkam. Expert in vertical riser shafts, PRV valves, pressure pumps, and water meter testing.'),
('wrk-kumar', 'usr-worker-kumar', 'coop-tambaram', 'independent', 'cat-plumb', 6, 95, 180, 4.75, 54, 199.00, 'verified', TRUE, TRUE, 12.8550, 80.1650, 18, 'Local Ponmar area independent plumbing technician. Flexible timings, prompt service, and affordable middle-class household solutions.'),
('wrk-murugan', 'usr-worker-murugan', 'coop-ponmar', 'cooperative', 'cat-elec', 9, 210, 360, 4.85, 122, 199.00, 'verified', TRUE, TRUE, 12.8640, 80.1710, 10, 'Licensed Wireman Grade B. Ponmar Labour Society member. Specializes in 3-phase load balance, MCB rewiring, inverter setup, and emergency power failure fixes.'),
('wrk-lakshmi', 'usr-worker-lakshmi', 'coop-medavakkam', 'apartment_specialist', 'cat-clean', 7, 280, 410, 4.90, 160, 299.00, 'verified', TRUE, TRUE, 12.8680, 80.1790, 20, 'Lead supervisor for Apartment Deep Cleaning Guild. Uses high-efficiency non-toxic sanitization, steam cleaners, and tile scrubbing equipment.');

-- 11. Worker Skills
INSERT INTO worker_skills (id, worker_id, skill_name, proficiency) VALUES
('sk-1', 'wrk-ravi', 'Pipe Leak Repair', 'expert'),
('sk-2', 'wrk-ravi', 'Tap & Mixer Valve Servicing', 'expert'),
('sk-3', 'wrk-ravi', 'Overhead Tank Connection', 'intermediate'),
('sk-4', 'wrk-ravi', 'Emergency Water Leakage', 'expert'),

('sk-5', 'wrk-arun', 'Apartment Shaft Plumbing', 'expert'),
('sk-6', 'wrk-arun', 'Pressure Pump Calibration', 'expert'),
('sk-7', 'wrk-arun', 'Multi-Floor Drainage Clearing', 'expert'),

('sk-8', 'wrk-kumar', 'Geyser Plumbing Connection', 'expert'),
('sk-9', 'wrk-kumar', 'Drain Block Removal', 'intermediate'),

('sk-10', 'wrk-murugan', 'MCB Short Circuit Repair', 'expert'),
('sk-11', 'wrk-murugan', 'Inverter System Diagnostics', 'expert'),
('sk-12', 'wrk-murugan', '3-Phase Phase Shifting', 'expert');

-- 12. Worker Certificates
INSERT INTO worker_certificates (id, worker_id, title, issuing_body, issue_year) VALUES
('cert-1', 'wrk-ravi', 'ITI Plumber National Trade Certificate', 'National Council for Vocational Training (NCVT)', 2017),
('cert-2', 'wrk-ravi', 'Labour Cooperative Society Skill Accreditation', 'Ponmar Cooperative Society Ltd.', 2021),
('cert-3', 'wrk-arun', 'Advanced High-Rise Plumbing Certification', 'Indian Plumbing Association (IPA)', 2019),
('cert-4', 'wrk-murugan', 'Tamil Nadu Electrical Licensing Board - "B" Wireman', 'TN Electrical Inspectorate', 2016);

-- 13. Cooperative Memberships
INSERT INTO cooperative_members (id, cooperative_id, worker_id, membership_no, joined_date, shares_count, status) VALUES
('cm-1', 'coop-ponmar', 'wrk-ravi', 'PON-MEM-0042', '2021-04-10', 25, 'active'),
('cm-2', 'coop-medavakkam', 'wrk-arun', 'MED-MEM-0118', '2020-08-15', 30, 'active'),
('cm-3', 'coop-ponmar', 'wrk-murugan', 'PON-MEM-0089', '2021-09-01', 20, 'active');

-- 14. Worker Welfare & Insurance
INSERT INTO worker_welfare (id, worker_id, cooperative_id, welfare_balance, total_contributions, training_modules_completed) VALUES
('wf-ravi', 'wrk-ravi', 'coop-ponmar', 12450.00, 18900.00, 4),
('wf-arun', 'wrk-arun', 'coop-medavakkam', 22100.00, 31400.00, 6),
('wf-murugan', 'wrk-murugan', 'coop-ponmar', 16800.00, 24300.00, 5);

INSERT INTO insurance (id, worker_id, policy_number, provider_name, policy_type, coverage_amount, status, valid_from, valid_until) VALUES
('ins-ravi', 'wrk-ravi', 'COOP-INS-TN-2025-0041', 'Cooperative Labour Welfare Trust', 'Group Personal Accident & Health', 200000.00, 'active', '2025-01-01', '2026-12-31'),
('ins-arun', 'wrk-arun', 'COOP-INS-TN-2025-0098', 'Cooperative Labour Welfare Trust', 'Group Personal Accident & Health', 200000.00, 'active', '2025-01-01', '2026-12-31'),
('ins-murugan', 'wrk-murugan', 'COOP-INS-TN-2025-0155', 'Cooperative Labour Welfare Trust', 'Group Personal Accident & Health', 200000.00, 'active', '2025-01-01', '2026-12-31');

-- 15. Sample Bookings (Active & Completed)
INSERT INTO bookings (id, booking_reference, customer_id, worker_id, service_id, cooperative_id, provider_type, tier, status, is_emergency, is_apartment, apartment_details, service_address, latitude, longitude, scheduled_date, scheduled_time, problem_description, base_price, travel_charge, emergency_charge, additional_charge, discount_amount, total_amount, worker_payout, cooperative_contribution, platform_fee, arrival_otp, completion_otp, arrival_otp_verified, completion_otp_verified) VALUES
('bk-demo-active', 'CS-2026-9812', 'cust-1', 'wrk-ravi', 'srv-plumb-pipe', 'coop-ponmar', 'cooperative', 'budget', 'worker_on_way', FALSE, TRUE, 'Green Valley Apartments, Block B, Flat 402', 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai', 12.8594, 80.1706, CURRENT_DATE, '10:30 AM', 'Kitchen sink cold water pipe leaking near angle stopcock valve.', 199.00, 30.00, 0.00, 0.00, 0.00, 229.00, 195.00, 24.00, 10.00, '4829', '8192', FALSE, FALSE),
('bk-demo-completed', 'CS-2026-9401', 'cust-1', 'wrk-murugan', 'srv-elec-mcb', 'coop-ponmar', 'cooperative', 'budget', 'completed', FALSE, TRUE, 'Green Valley Apartments, Block B, Flat 402', 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai', 12.8594, 80.1706, DATE_SUB(CURRENT_DATE, INTERVAL 3 DAY), '02:00 PM', 'Hall AC switch sparking and tripping main MCB breaker.', 199.00, 30.00, 0.00, 0.00, 0.00, 229.00, 195.00, 24.00, 10.00, '3142', '9012', TRUE, TRUE);

-- 16. Invoices
INSERT INTO invoices (id, invoice_number, booking_id, customer_name, customer_phone, customer_address, worker_name, cooperative_name, service_title, base_charge, travel_charge, emergency_surcharge, welfare_contribution, grand_total, worker_payout_amount, payment_mode) VALUES
('inv-9401', 'INV-CS-2026-9401', 'bk-demo-completed', 'Abinesh Gokul', '+91 98400 11111', 'Flat 402, Block B, Green Valley Apartments, Ponmar, Chennai', 'Muruganandam K.', 'Ponmar Labour & Artisan Cooperative Society Ltd.', 'Switchboard & MCB Fuse Repair', 199.00, 30.00, 0.00, 24.00, 229.00, 195.00, 'UPI Online (GPay/PhonePe)');

-- 17. Reviews
INSERT INTO reviews (id, booking_id, customer_id, worker_id, overall_rating, professionalism_rating, punctuality_rating, pricing_satisfaction_rating, behavior_rating, comment) VALUES
('rev-9401', 'bk-demo-completed', 'cust-1', 'wrk-murugan', 5, 5, 5, 5, 5, 'Murugan came on time, quickly identified the burnt modular socket behind the switchboard, replaced it cleanly, and tested the circuit. Very reasonable charge of ₹229!');

-- 18. Demand Predictions & Workforce Allocation
INSERT INTO demand_predictions (id, location_id, service_category_id, predicted_date, time_window, demand_level, demand_percentage_increase, recommended_workers, available_workers, worker_shortage) VALUES
('dp-1', 'loc-ponmar', 'cat-plumb', CURRENT_DATE, '06:00 PM - 09:00 PM', 'HIGH', 34.50, 6, 3, 3),
('dp-2', 'loc-ponmar', 'cat-elec', CURRENT_DATE, '06:00 PM - 09:00 PM', 'HIGH', 28.00, 5, 2, 3),
('dp-3', 'loc-medavakkam', 'cat-plumb', CURRENT_DATE, '06:00 PM - 09:00 PM', 'MEDIUM', 18.20, 8, 7, 1),
('dp-4', 'loc-tambaram', 'cat-clean', CURRENT_DATE, '07:00 AM - 12:00 PM', 'HIGH', 42.00, 10, 5, 5);

INSERT INTO workforce_allocations (id, cooperative_id, source_location, target_location, service_category, recommended_worker_count, urgency, reason, status) VALUES
('wa-1', 'coop-ponmar', 'Tambaram Central Depot', 'Ponmar Residential Belt', 'Plumbing', 3, 'high', 'Monsoon pipeline maintenance surge + apartment association service requests', 'suggested'),
('wa-2', 'coop-medavakkam', 'Velachery West', 'Medavakkam Junction', 'Electrical', 2, 'normal', 'Evening peak inverter and switchboard maintenance demand', 'deployed');
