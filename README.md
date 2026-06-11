# Rently.pk - Car Rental Platform

A modern, full-stack car rental platform built with Next.js, MongoDB, and NextAuth.js. Rently.pk enables users to browse, filter, and book cars across Pakistan with a seamless authentication and booking experience.

## 🚀 Features

### Core Features
- **User Authentication**: Email/password login and Google OAuth 2.0 sign-in
- **Car Browsing**: Real-time car listings with advanced filtering (type, brand, fuel, price)
- **Booking System**: Secure booking with user authentication and history tracking
- **User Dashboard**: View and manage your bookings with full details
- **Role-Based Access**: Admin and user role management for API endpoints

### UI/UX Features
- **Dark/Light Mode**: Full theme support with persistent storage
- **Responsive Design**: Mobile-optimized interface for all screen sizes
- **Real-Time Validation**: Form validation with user-friendly error messages
- **Loading States**: Skeleton loaders for smooth data fetching
- **Protected Routes**: Automatic redirects for unauthenticated users

## 🛠 Tech Stack

- **Frontend**: Next.js 16.2.7, React 19, TypeScript
- **Styling**: Tailwind CSS 4.0
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js v4.24.14 with Google OAuth
- **Password Hashing**: bcryptjs
- **UI Components**: Lucide React Icons

## 📋 Prerequisites

- **Node.js**: v16+ installed
- **npm/yarn**: Package manager
- **MongoDB**: Local instance or MongoDB Atlas account
- **Google Cloud Console**: For OAuth credentials (optional)

## 🔧 Installation & Setup

### 1. Clone & Install Dependencies

```bash
cd rent-a-car
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and update with your values:

```bash
cp .env.example .env.local
```

#### Required Variables:

**MongoDB Configuration** (Choose one):
```env
# Local MongoDB (for development)
MONGODB_URI=mongodb://localhost:27017/rently_pk

# MongoDB Atlas (for production)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rently_pk?retryWrites=true&w=majority
```

**NextAuth Configuration**:
```bash
# Generate a secret with: openssl rand -base64 32
NEXTAUTH_SECRET=your_generated_secret_here
NEXTAUTH_URL=http://localhost:3000
```

**Google OAuth (Optional)**:
```env
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
```

### 3. Setup MongoDB

**Option A: Local MongoDB Development**
```bash
# Windows
mongod --dbpath "C:\path\to\mongodb\data"

# Mac/Linux
mongod --dbpath /path/to/mongodb/data
```

**Option B: MongoDB Atlas (Recommended for Production)**
1. Create account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a cluster and get connection string
3. Add to `.env.local`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rently_pk
   ```

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 5. Test Database Connection

Visit `http://localhost:3000/api/health` to check if the database is connected.

Expected response:
```json
{
  "success": true,
  "message": "Database connection successful",
  "data": {
    "database": "MongoDB",
    "users": 0,
    "cars": 4,
    "bookings": 0,
    "timestamp": "2026-06-06T11:00:00.000Z"
  }
}
```

## 📖 Usage

### Register & Login
1. Navigate to `http://localhost:3000/register`
2. Enter your details and create an account
3. Or sign in with Google via the login page

### Browse & Book Cars
1. Go to `http://localhost:3000`
2. Use filters to find your preferred car (type, brand, fuel, price)
3. Click "Book Now" on a car
4. Fill in booking details
5. Confirm booking (requires authentication)

### View Your Bookings
1. Log in to your account
2. Click "Profile" in the navbar
3. See all your bookings with full details

## 🔐 Authentication & Security

- **JWT Sessions**: Secure token-based authentication
- **Password Hashing**: bcryptjs with salt rounds
- **Protected Routes**: Middleware-enforced route protection
- **API Authorization**: Role-based access control (User/Admin)
- **NextAuth Integration**: Production-ready session management

## 🏗 Project Structure

```
app/
├── api/                          # Backend API routes
│   ├── auth/                     # Authentication endpoints
│   │   ├── register/            # User registration
│   │   ├── login/               # Email/password login
│   │   └── [...nextauth]/       # NextAuth endpoint
│   ├── cars/                    # Car listing endpoints
│   ├── bookings/                # Booking endpoints
│   └── health/                  # Health check endpoint
├── components/
│   ├── Layout.tsx               # Navbar & Footer with auth UI
│   ├── CarCard.tsx              # Car listing card component
│   └── BookingModal.tsx         # Booking form modal
├── lib/
│   ├── db.ts                    # MongoDB connection
│   ├── mongodb.ts               # MongoDB adapter for NextAuth
│   └── auth.ts                  # Auth helper utilities
├── models/
│   ├── User.ts                  # User schema
│   ├── Car.ts                   # Car listing schema
│   └── Booking.ts               # Booking schema
├── login/page.tsx               # Login page
├── register/page.tsx            # Registration page
├── profile/page.tsx             # User profile & bookings
├── page.tsx                     # Homepage with car listing
└── providers.tsx                # NextAuth SessionProvider

middleware.ts                     # Route protection middleware
.env.example                      # Environment variables template
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login with email/password
- `POST/GET /api/auth/[...nextauth]` - NextAuth endpoint

### Cars
- `GET /api/cars` - List all cars (with auto-seeding)
- `POST /api/cars` - Create car (admin only)

### Bookings
- `GET /api/bookings` - Get user's bookings (or all if admin)
- `POST /api/bookings` - Create booking (requires auth)

### Utilities
- `GET /api/health` - Database connectivity check

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Self-Hosted

1. Build the application:
   ```bash
   npm run build
   ```

2. Start production server:
   ```bash
   npm start
   ```

## 🐛 Troubleshooting

### "MongoDB Connection Failed"
- Ensure MongoDB is running: `mongod --version`
- Check `MONGODB_URI` in `.env.local`
- Try health check: `GET http://localhost:3000/api/health`

### "NextAuth Session Error"
- Generate new secret: `openssl rand -base64 32`
- Update `NEXTAUTH_SECRET` in `.env.local`
- Clear browser cookies and retry

### "Google OAuth Not Working"
- Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- Add `http://localhost:3000/api/auth/callback/google` to redirect URIs
- Check Google Cloud Console for API enablement

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📝 License

This project is open source and available under the MIT License.
