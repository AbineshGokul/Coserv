# CoServe Setup & Run Guide

## Prerequisites
- Node.js 18+ or 20+
- npm or yarn
- Optional: MySQL 8.0+ server (defaults to embedded zero-config relational store if MySQL is not running)

## Quick Start
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env`:
   ```bash
   cp .env.example .env
   ```
   Add your `GEMINI_API_KEY` to enable AI problem diagnosis and demand forecasting.
3. Start Full-Stack App:
   ```bash
   npm run dev
   ```
   The application runs unified on `http://localhost:3000`.

## Seed Accounts (Password: `Demo@123`)
- **Customer**: `customer@coserve.demo`
- **Worker**: `worker@coserve.demo`
- **Cooperative Admin**: `cooperative@coserve.demo`
- **Apartment Admin**: `apartment@coserve.demo`
- **Central Admin**: `admin@coserve.demo`
