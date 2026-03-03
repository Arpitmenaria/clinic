# 🐾 Veterinary Scheduling Dashboard

A multi-tenant veterinary clinic scheduling dashboard built using **Next.js (App Router)** and **TypeScript**.

This project demonstrates service listing, dynamic filtering, and appointment booking integration with mock NestJS APIs.

---

## 🚀 Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Mock API Integration (Simulating NestJS backend)

---

## 🌍 Working URL

After running the project locally, open:

http://localhost:3000/clinic?clinicId=clinic_abc

---

## ✨ Features Implemented

### ✅ Part 1: Service Listing & Filtering
- Fetch clinic services using `clinicId` from URL search params
- Display services as cards with:
  - Name
  - Price (formatted using clinic currency)
  - Duration
  - Category
  - Available slots
- Filter by:
  - Category (All / Checkup / Vaccination / Surgery)
  - Service name (search input)
- Combined filtering (search + category)
- Graceful error and empty states

---

### ✅ Part 2: Appointment Booking Flow
- "Book Now" button disabled if service is unavailable
- Booking form includes:
  - Pet Name
  - Owner Name
  - Owner Phone
  - Slot selector (from available slots)
- On submit:
  - Calls mocked `POST /api/appointments`
  - Displays success message with appointment ID
- After successful booking:
  - Booked slot is removed from the UI

---

### ✅ Part 3: Multi-Tenant Awareness
- Clinic name displayed in header
- Currency displayed and used for price formatting
- Supports dynamic `clinicId` via URL parameter

---

## 📦 Demo Data

Currently, the application uses **mock/demo data** to simulate the NestJS backend APIs.

This ensures:
- The project runs independently without requiring a backend server.
- Easy setup and testing.
- Clean demonstration of frontend architecture and API integration patterns.

Mocked endpoints:
- `GET /api/services`
- `POST /api/appointments`

---

## 🛠️ Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/Arpitmenaria/clinic.git

Install dependencies:
npm install

Start the development server:
npm run dev

Open in browser:
http://localhost:3000/clinic?clinicId=clinic_abc

Architecture Notes
Uses Next.js App Router with proper server/client component separation.
Strong TypeScript typing (no any usage).
Server component fetches clinic data.
Client components handle filtering and booking state.
UI updates dynamically after booking without full refresh.

Assumptions
Backend APIs are assumed to exist in production.
For this assessment, APIs are mocked to focus on frontend integration and architecture.

