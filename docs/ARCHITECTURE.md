# CoServe System Architecture

## Overview
CoServe ("Cheap. Trusted. Professional.") is a cooperative gig services platform empowering labour cooperative societies to deliver affordable, high-quality, verified household and community services to middle-class households and apartment communities.

```
[ Customer App | Worker App | Apartment Portal | Cooperative Dashboard | Admin Dashboard ]
                                       │
                                       ▼
                       [ REST API Gateway / Express Router ]
                                       │
        ┌──────────────────────────────┼──────────────────────────────┐
        ▼                              ▼                              ▼
 [ Auth & RBAC ]              [ Core Services ]              [ Smart Matching & AI ]
 • JWT Tokens                 • Booking Engine               • 7-Factor Ranking
 • Role verification          • Fair Wage Engine             • Gemini API Diagnosis
 • Session security           • Emergency Dispatch           • Demand Forecasting
                              • Live Tracking & OTP          • Workforce Allocation
                              • Invoicing & Payments
                                       │
                                       ▼
                        [ Dual-Mode Relational DB ]
                  • MySQL 8.0+ / MariaDB Connection Pool
                  • Fallback Persistent Relational Store
                                       │
        ┌──────────────────────────────┴──────────────────────────────┐
        ▼                                                             ▼
[ External Adapters ]                                         [ Welfare Trust ]
• Mock Razorpay Gateway                                       • Health & Accident Insurance
• Real-time Geolocation Simulation                            • Cooperative Fund Contributions
• Multi-language i18n Engine (EN/TA/HI/KN/TE)                 • Worker Skill Certifications
```

## Smart Matching Algorithm
Workers are evaluated on a weighted multi-factor formula:
$$\text{Score} = (0.25 \times \text{Distance}) + (0.20 \times \text{Skill}) + (0.15 \times \text{Availability}) + (0.10 \times \text{Rating}) + (0.10 \times \text{Experience}) + (0.10 \times \text{Affordability}) + (0.05 \times \text{Demand}) + (0.05 \times \text{Response})$$

For Emergency mode, Distance, Availability, and Response Time weights are prioritized (40% Distance, 30% Response/Availability).

## Fair Wage Engine
Worker payouts are 100% transparent:
$$\text{Worker Earnings} = \text{Base Rate} + \text{Skill Allowance} + \text{Travel Allowance} + \text{Emergency Bonus}$$
Cooperative societies retain a small, transparent welfare contribution (5%) for worker group insurance and emergency family aid.
