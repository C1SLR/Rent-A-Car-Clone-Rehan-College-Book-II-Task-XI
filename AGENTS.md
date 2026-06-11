<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Rent-a-Car Project Progress Summary

This file summarizes the current state of the project and outlines next steps for future agents.

## 🚀 Project Overview
A Next.js based car rental platform (Rently.pk) for Pakistan, featuring a modern UI with Tailwind CSS and a MongoDB/Mongoose backend.

## ✅ Completed Work

### 🏗️ Architecture & Infrastructure
- **Framework**: Next.js 16.2.7 (App Router)
- **Database**: MongoDB with Mongoose (`app/lib/db.ts`)
- **Authentication**: NextAuth v4.24.14 with Google OAuth and Credentials providers
- **Styling**: Tailwind CSS 4.0
- **State Management**: React `useState` for UI and NextAuth `useSession()` for auth state

### 🔐 Authentication & Authorization System
- **Login Page** (`app/login/page.tsx`): Email/password form + Google OAuth button
- **Register Page** (`app/register/page.tsx`): New user registration with validation
- **User Profile Page** (`app/profile/page.tsx`): View user info and booking history
- **Navbar Auth UI** (`app/components/Layout.tsx`): Dynamic login/profile buttons based on auth status
- **Session Provider** (`app/providers.tsx`): NextAuth SessionProvider for global auth context
- **Route Middleware** (`middleware.ts`): Protects `/profile`, `/admin`, `/bookings` routes
- **Auth Helpers** (`app/lib/auth.ts`): Reusable server-side auth utilities for API routes
- **NextAuth Config** (`app/api/auth/[...nextauth]/route.ts`): Google OAuth + Credentials providers with JWT session

### 📱 Frontend Components (`app/components/`)
- `Layout.tsx`: Navbar with dynamic auth UI, Footer with site info
- `CarCard.tsx`: Reusable card component for displaying vehicle details
- `BookingModal.tsx`: Interactive modal with authentication check and error handling
- `app/page.tsx`: Landing page with real-time car fetching from API

### 🛠️ Backend API (`app/api/`)
- **Authentication**: 
  - `POST /api/auth/register`: User registration with bcrypt password hashing
  - `POST /api/auth/login`: User login with JWT token generation (via NextAuth Credentials)
  - `POST/GET /api/auth/[...nextauth]`: NextAuth endpoint with Google OAuth + Credentials
- **Cars**:
  - `GET /api/cars`: Fetch car listings from database (with auto-seeding)
  - `POST /api/cars`: Create new car (admin-only)
- **Bookings**:
  - `GET /api/bookings`: Get user's bookings (admin sees all)
  - `POST /api/bookings`: Create new booking with user authentication
- **Health Check**:
  - `GET /api/health`: Database connectivity test endpoint

### 📊 Data Models (`app/models/`)
- `User.ts`: User schema with roles (User/Admin), email indexing, password hashing
- `Car.ts`: Detailed car listing schema (brand, type, fuel, price, rating, features)
- `Booking.ts`: Booking schema with userId association, status tracking, timestamps

### 🎨 UI/UX Implementation
- [x] Dark/Light mode toggle (fully functional with Tailwind v4 class selector)
- [x] Responsive filter sidebar (collapsible on mobile)
- [x] Loading skeleton states for API calls
- [x] Error message display with user-friendly guidance
- [x] Form validation on login/register pages
- [x] Auth-gated booking modal with redirect to login
- [x] Car search and filtering interface
- [x] User profile with booking history display

### 📋 Configuration & Documentation
- `.env.example`: Complete environment variables template with descriptions
- Comprehensive auth setup with NextAuth configuration
- API security with JWT and role-based access control

---

## 📋 Pending Tasks & Next Steps

### 1. �️ Database Setup (User's Responsibility)
- [ ] **Option A**: Start local MongoDB (`mongod --dbpath /path/to/data`)
- [ ] **Option B**: Create MongoDB Atlas account and configure connection string
- [ ] Add `.env.local` with required variables from `.env.example`
- [ ] Test health endpoint: `GET http://localhost:3000/api/health`

### 2. 🔐 OAuth Configuration (Optional, for Production)
- [ ] Create Google Cloud project and enable Google+ API
- [ ] Generate OAuth 2.0 credentials (Web application type)
- [ ] Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to `.env.local`
- [ ] Test Google OAuth button on login page

### 3. 📧 Email & Notifications (Future Phase)
- [ ] Implement email verification on registration
- [ ] Add booking confirmation emails
- [ ] Setup email provider (SendGrid, Mailgun, or Nodemailer)

### 4. 💳 Payment Gateway (Future Phase)
- [ ] Integrate payment provider (Stripe, JazzCash, EasyPaisa)
- [ ] Add payment processing to booking flow
- [ ] Implement receipt generation

### 5. 🖼️ Image Upload (Future Phase)
- [ ] Integrate Cloudinary or AWS S3 for car image uploads
- [ ] Add image upload UI to admin panel
- [ ] Implement image optimization

---

## 📝 Technical Notes for Next Agents
- **Environment**: Copy `.env.example` to `.env.local` and fill in the values
  - **Critical**: `MONGODB_URI` - without this, registration and bookings will fail
  - **Critical**: `NEXTAUTH_SECRET` - generate with `openssl rand -base64 32`
  - **Optional**: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` - for OAuth (currently visible on login page but non-functional without these)
- **Database**: 
  - Using Mongoose for MongoDB access (connection cached in `app/lib/db.ts`)
  - Local development: `mongodb://localhost:27017/rently_pk`
  - Production: MongoDB Atlas connection string with credentials
- **Authentication**:
  - NextAuth v4 with JWT session strategy
  - Credentials provider validates against Mongoose User model with bcrypt
  - Google OAuth provider configured, ready for env vars
  - Session includes user ID and role for authorization
- **API Convention**: Standard Next.js Route Handlers in `app/api/.../route.ts`
- **Styling**: Tailwind 4 with class-based dark mode (selector strategy: `@custom-variant dark (&:where(.dark, .dark *))`)
- **Auth Helpers**: Reusable functions in `app/lib/auth.ts` for API route protection
  - `requireAuth(request)` - returns 401 if not authenticated
  - `requireAdmin(request)` - returns 403 if not admin
  - `getAuthUser()` - returns current user object
- **Data Fallback**: If MongoDB fails, homepage falls back to MOCK_CARS for graceful degradation
- **Health Check**: Use `/api/health` endpoint to test database connectivity

## Implementation Status Summary

| Feature | Status | Notes |
|---------|--------|-------|
| **Authentication** | ✅ Complete | Login, Register, Google OAuth (needs env vars), Session management |
| **Authorization** | ✅ Complete | Protected routes, Role-based API access, Middleware |
| **User Profile** | ✅ Complete | View bookings, logout, auth-gated |
| **Car Listing** | ✅ Complete | Real API fetch (with MOCK_CARS fallback), Filtering, Sorting |
| **Booking System** | ✅ Complete | Auth-gated, User association, Database persistence |
| **Database** | ⚠️ Configured | Needs MongoDB setup + `.env.local` configuration |
| **Email** | ❌ Not Started | For booking confirmations (future phase) |
| **Payments** | ❌ Not Started | Integration pending (future phase) |
| **Admin Panel** | ❌ Not Started | CRUD for cars/bookings (future phase) |
| **Image Upload** | ❌ Not Started | Cloudinary/S3 integration (future phase) |

## Quick Start for User

1. **Setup MongoDB**:
   ```bash
   # Option A: Local MongoDB
   mongod --dbpath "path/to/data/folder"
   
   # Option B: MongoDB Atlas
   # Create account at mongodb.com/cloud/atlas
   # Copy connection string
   ```

2. **Configure Environment**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your MongoDB URI and other values
   ```

3. **Generate NextAuth Secret**:
   ```bash
   openssl rand -base64 32
   # Add the output to NEXTAUTH_SECRET in .env.local
   ```

4. **Test Database Connection**:
   ```bash
   npm run dev
   # Visit http://localhost:3000/api/health
   # Should return success with user/car/booking counts
   ```

5. **Register & Test**:
   - Go to http://localhost:3000/register
   - Create a test account
   - Login and create a booking
   - Visit http://localhost:3000/profile to view bookings
