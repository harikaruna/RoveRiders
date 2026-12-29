# RoveRiders

RoveRiders is a full-stack bike rental platform built with React, Vite, Express, and MySQL. It provides a rider portal for searching hubs, verifying driving licenses, and booking bikes, alongside a hub admin portal for managing bike inventory, maintenance, pickups, drop-offs, and billing.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, React Router, Axios, Motion, React Hot Toast
- **Backend**: Node.js, Express 5, MySQL (`mysql2` connection pool), JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `cors`, `dotenv`

## Features

### Rider Portal
- Registration and login with Indian 10-digit mobile number validation
- Driving license verification (Indian DL format) required before booking
- Search available bikes by city, hub, and pickup/drop-off date and time
- Server-side pricing and 25% security deposit calculation
- Concurrent booking protection using transactional row locking (`SELECT ... FOR UPDATE`)
- View current and past bookings, payment breakdowns, and cancel upcoming bookings

### Hub Admin Portal
- Role-based authentication (`admin` vs `user` JWT roles) scoped per hub
- Dashboard metrics: available bikes, active trips, and bikes in maintenance
- Fleet inventory management with maintenance status toggling
- Manage booked bikes (mark as picked up) and active rentals (finalize drop-off with extra charges and payment recording)
- Automatic cancellation of expired unpicked bookings every 5 minutes

## Project Structure

```text
RoveRiders/
├── Backend/
│   ├── connect.js                  # MySQL connection pool
│   ├── main.js                     # Express app, CORS, routes, auto-cancel scheduler
│   ├── middleware/                 # Rate limiting
│   ├── routes/                     # /user and /admin Express routers
│   ├── utils/                      # Cookie config, Indian phone & DL validators
│   └── controllers/
│       ├── adminController/        # Hub auth, dashboard, fleet & trip management
│       ├── commonController/       # JWT/role middleware, logout, dropdowns
│       └── userController/         # Rider auth, search, booking, cancellations
└── Frontend/
    ├── context/                    # AuthContext with session verification
    └── src/
        ├── Services/               # API service helpers
        ├── utils/                  # Phone validation helper
        └── pages/
            ├── adminPages/         # Admin login, dashboard, inventory, trips, billing
            ├── userPages/          # Rider auth, search, bike details, payment, dashboard
            └── components/         # Navbars, bike cards, modals
```

## Prerequisites

- Node.js (v18+ recommended)
- MySQL server running locally with the `roveriders` database

## Setup & Installation

### 1. Backend

```bash
cd Backend
npm install
```

Create `Backend/.env` (you can copy from `Backend/.env.example`):

```env
PORT=3000
CLIENT_URL=http://localhost:5173
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=roveriders
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm start
```

### 2. Frontend

```bash
cd Frontend
npm install
```

Ensure `Frontend/.env` points to your backend API:

```env
VITE_API_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## API Overview

### User Routes (`/user`)
- `POST /user/register` — Register a rider account (rate-limited)
- `POST /user/login` — Rider login (rate-limited, sets HTTP-only JWT cookie)
- `POST /user/logout` — Clear auth cookie
- `GET /user/me` — Fetch current authenticated rider profile
- `POST /user/verify` — Verify rider Indian driving license
- `POST /user/cityDropdown`, `POST /user/hubDropdown` — Fetch cities and hubs
- `POST /user/findBikes` — Find available bikes for a hub and time window
- `POST /user/bike/` — Fetch bike details
- `POST /user/bookBike` — Create booking and security deposit record
- `POST /user/bookings` — List current and past rider bookings
- `POST /user/cancelBooking` — Cancel a booked reservation

### Admin Routes (`/admin`)
- `POST /admin/login` — Hub admin login (rate-limited, sets HTTP-only JWT cookie)
- `POST /admin/register` — Register a new hub & admin (requires authenticated admin or optional `ADMIN_REGISTER_SECRET` header)
- `POST /admin/logout` — Clear auth cookie
- `POST /admin/cityDropDown`, `POST /admin/hubDropDown` — Public dropdowns for admin login
- `POST /admin/verify` — Verify authenticated admin session
- `POST /admin/allBikes`, `POST /admin/toggleBikeMaintenance` — Hub fleet management
- `POST /admin/bookedBikes`, `POST /admin/pickedBikes` — View hub bookings and active trips
- `POST /admin/makeBikePicked` — Mark a booked bike as picked up
- `POST /admin/finalizeDropped` — Finalize drop-off, extra charges, and payment
- `POST /admin/autoCancelExpired` — Cancel expired unpicked bookings for the hub
- `POST /admin/inMaintenance`, `POST /admin/currentlyPicked`, `POST /admin/availableBikes`, `POST /admin/hubDetails` — Hub dashboard metrics
