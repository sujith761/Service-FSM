# FSM Pro — Intelligent Field Service Management Platform

**Tagline:** Smart Allocation. Real-Time Tracking. Seamless Service.

FSM Pro is a frontend-only monorepo with 3 separate React + Vite SPAs:
- **Client App** (`3000`)
- **Technician App** (`3001`)
- **Admin App** (`3002`)

It simulates backend behavior using JSON seed data + `localStorage` persistence, including round-robin allocation, OTP verification flow, and real-time-like tracking UI.

---

## Tech Stack

- React 18 + Vite
- React Router v6
- Tailwind CSS
- Framer Motion
- Lucide Icons
- Recharts (Admin analytics)
- LocalStorage mock backend

---

## Monorepo Structure

```text
field-service-platform/
├── client/
├── technician/
├── admin/
└── shared/
    ├── api/
    ├── components/
    ├── hooks/
    ├── utils/
    └── data/
```

---

## Setup

From `field-service-platform/` root:

```bash
# install root shared deps (required for shared/* imports)
npm install

# client
cd client
npm install
npm run dev

# technician (new terminal)
cd ../technician
npm install
npm run dev

# admin (new terminal)
cd ../admin
npm install
npm run dev
```

---

## App URLs

- Client: http://localhost:3000
- Technician: http://localhost:3001
- Admin: http://localhost:3002

---

## Demo Credentials

### Client
- `rahul@example.com` / `password123`
- `priya@example.com` / `password123`

### Technician
- `vikram@example.com` / `tech123`
- `arjun@example.com` / `tech123`

### Admin
- `admin@fsmpro.com` / `admin123`

---

## Simulation Logic Included

- **Round Robin Allocation**: Assigns next available technician by category specialization
- **OTP Service**: Generates 6-digit `startOtp` and `endOtp` with expiry metadata
- **Booking Flows**:
  - Standard: `Requested → Allocated → InProgress → Completed → Paid`
  - Inspection: `Requested → Inspection → QuoteSubmitted → QuoteAccepted → InProgress`
- **Real-time Tracking UI**: Simulated moving location and progress indicators

---

## Key UI Features

- Light mild patterned background + animated gradient blobs
- Glassmorphism + soft neumorphic depth
- Smooth Framer Motion transitions
- Floating dashboard cards and status badges
- Animated OTP input, status timeline, slide modal, notification panel
- Mobile-responsive layouts across all 3 apps

---

## Build Verification

All apps compile successfully:

```bash
cd client && npm run build
cd ../technician && npm run build
cd ../admin && npm run build
```

---

## Notes

- No Express backend is used.
- Seed JSON is in `shared/data`.
- Runtime persistence/state lives in browser `localStorage`.
