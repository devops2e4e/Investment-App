# 💎 FINEXA – Investment Simulation Platform
## Documentation

**Version:** 1.1.0  
**Last Updated:** July 23, 2026  
**License:** MIT  
**Repository:** [https://github.com/devops2e4e/Investment-App](https://github.com/devops2e4e/Investment-App)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Environment Variables](#environment-variables)
3. [Quick Start](#quick-start)
4. [Features](#features)
5. [Technology Stack](#technology-stack)
6. [Project Structure](#project-structure)
7. [Investment Simulator](#investment-simulator)
8. [API Documentation](#api-documentation)
9. [Database Schema](#database-schema)
10. [Troubleshooting](#troubleshooting)
11. [Changelog](#changelog)

---

## Project Overview

**FINEXA** is a premium investment simulation platform providing a safe, educational environment for learning portfolio management and market analysis. Built with React, TypeScript, Express, and MongoDB.

### Key Objectives
- Safe sandbox for learning investment strategies
- Simulate real-world trading scenarios
- Track portfolio performance over time
- Project long-term growth with the simulator
- Educate users about market dynamics
- Premium, professional user experience

---

## Environment Variables

Copy [`.env.example`](./.env.example) to `.env` before running locally:

```bash
cp .env.example .env
```

### `.env.example`

```bash
# Frontend (Vite) – backend API base URL including /api
# Local:  VITE_API_URL=http://localhost:5000/api
# Prod:   VITE_API_URL=https://investmentapi.e4eweb.space/api
VITE_API_URL=

# Backend (Express) – MongoDB connection string
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/finexa

# Backend JWT signing secret (optional for local use)
# SECRET_KEY=replace_with_a_long_random_string
```

| Variable | Scope | Required | Notes |
|----------|-------|----------|-------|
| `VITE_API_URL` | Frontend | Recommended | Must include the `/api` suffix. If unset, the client uses `/api`. |
| `MONGODB_URI` | Backend | **Yes** | Without this, the server logs a critical error and cannot persist data. |
| `SECRET_KEY` | Backend | Optional | JWT signing key. Defaults to a local development fallback in `server/index.js`. |
| `PORT` | Backend | Optional | Defaults to `5000`. |

Vite only exposes variables prefixed with `VITE_` to the browser. Restart `npm run dev` after changing `.env`.

---

## Quick Start

### Prerequisites
- Node.js (v18.x or higher recommended)
- npm
- MongoDB (Atlas or local)

### Installation

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..

# Configure environment
cp .env.example .env
# Edit .env → set MONGODB_URI (and VITE_API_URL if needed)
```

### Running the Application

**Terminal 1 – Frontend:**
```bash
npm run dev
```
Runs on: `http://localhost:5173`

**Terminal 2 – Backend:**
```bash
cd server
node index.js
```
Runs on: `http://localhost:5000`

### First Steps
1. Open `http://localhost:5173`
2. Sign up to create an account
3. Start trading with ₦1,000,000 virtual balance
4. Open `/simulator` to explore growth projections

### Health Check
```http
GET /api/health
```
Returns API status and MongoDB connection state.

---

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Session persistence via `localStorage` (`finexa_token`)

### Investment Simulation (Trading)
- Virtual portfolio with ₦1,000,000 starting balance
- Buy/sell stocks, crypto, ETFs
- Transaction fee applied on trades
- Holdings tracking with average price
- Complete transaction history
- Portfolio reset functionality

### Growth Simulator (`/simulator`)
- Initial deposit, monthly contribution, duration, and risk profile controls
- Compound monthly return model (~8% / ~12% / ~18% APR by risk)
- Dynamic Y-axis compact formatting: **K / M / B / T** based on projection range
- Larger keyboard step increments on sliders + green focus ring for keyboard users
- Compact mobile tooltips to reduce overlap on small screens (e.g. iPhone 12)

### Dashboard & Analytics
- Net worth and balance display
- Portfolio performance charts
- Asset allocation visualization
- Recent transactions list
- Profit/loss indicators

### Responsive Design
- Mobile-first approach
- Touch-optimized interface
- Adaptive navigation
- Works on modern browsers

---

## Technology Stack

### Frontend
- **React** 19.2.0 – UI framework
- **TypeScript** 5.9.3 – Type safety
- **Vite** 7.2.4 – Build tool
- **Tailwind CSS** 4.1.18 – Styling
- **Framer Motion** 12.31.1 – Animations
- **Recharts** 3.7.0 – Charts
- **React Router** 7.13.0 – Routing
- **Axios** 1.13.4 – HTTP client

### Backend
- **Express** 5.2.1 – Web framework
- **MongoDB** via **Mongoose** 8.x – Database
- **JWT** 9.0.3 – Authentication
- **bcryptjs** 3.0.3 – Password hashing
- **CORS** 2.8.6 – Cross-origin requests

---

## Project Structure

```
FINEXA INVESTMENT APP/
├── src/
│   ├── components/
│   │   ├── dashboard/     # Holdings, allocation, invest modal
│   │   ├── layout/        # Header, sidebar, layouts
│   │   ├── market/        # Ticker, asset cards, price charts
│   │   ├── simulator/     # ProjectionChart, SliderControl
│   │   └── ui/            # Logo, InfoTooltip, placeholders
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   ├── MarketContext.tsx
│   │   └── SimulationContext.tsx
│   ├── pages/
│   │   ├── auth/          # Login, Signup
│   │   ├── dashboard/     # Dashboard, portfolio, market, history, simulator
│   │   └── …              # Marketing / legal pages
│   ├── services/          # API client + asset helpers
│   ├── utils/
│   │   └── formatCurrency.ts   # Compact ₦ M/B/T formatters
│   ├── App.tsx
│   └── main.tsx
├── server/
│   ├── index.js           # Express + MongoDB API
│   └── package.json
├── .env.example
├── DOCUMENTATION.md
├── README.md
├── Dockerfile
├── render.yaml
└── netlify.toml
```

---

## Investment Simulator

### Components
| File | Role |
|------|------|
| `src/pages/dashboard/SimulatorPage.tsx` | Page state + risk profile |
| `src/components/simulator/ProjectionChart.tsx` | Growth chart, metrics, tooltip |
| `src/components/simulator/SliderControl.tsx` | Accessible range inputs |
| `src/utils/formatCurrency.ts` | Shared compact Naira formatting |

### Y-axis scaling
`getCompactScale()` chooses a single unit from the maximum projected value so every tick stays consistent:

| Range | Suffix |
|-------|--------|
| ≥ ₦1 Trillion | `T` |
| ≥ ₦1 Billion | `B` |
| ≥ ₦1 Million | `M` |
| ≥ ₦1 Thousand | `K` |
| below | plain number |

### Keyboard slider behavior
- Mouse drag uses the fine `step` (e.g. ₦10,000).
- Arrow keys use a larger `keyboardStep` (e.g. ₦100,000 deposit / ₦25,000 monthly).
- Page Up/Down jump by 5× the keyboard step; Home/End jump to min/max.
- Focus-visible green ring indicates keyboard selection.

### Mobile tooltips
Custom Recharts tooltip content uses compact Naira labels, reduced padding/font size below `sm`, and a max width so overlays are less likely to cover the legend or data points on phones.

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```
Production frontends should set `VITE_API_URL` to the deployed API base (including `/api`).

### Authentication Endpoints

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "username": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: { "id": "...", "username": "John Doe", "email": "john@example.com" }
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: {
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { "id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

### Simulation Endpoints (Protected)

All require: `Authorization: Bearer <token>`

#### Get State
```http
GET /simulation/state

Response: {
  "balance": 950000,
  "holdings": [{ "symbol": "AAPL", "name": "Apple Inc.", "units": 10, "avg_price": 150.50 }],
  "transactions": [...]
}
```

#### Execute Trade
```http
POST /simulation/trade
Content-Type: application/json

{
  "asset": { "symbol": "AAPL", "name": "Apple Inc.", "price": 150.50 },
  "amount": 1500,
  "type": "Buy"
}

Response: { "success": true }
Error: { "error": "Insufficient funds" }
```

#### Reset Simulation
```http
POST /simulation/reset

Response: { "success": true }
```

#### Health
```http
GET /health

Response: { "status": "ok", "database": "connected", "timestamp": "..." }
```

---

## Database Schema

FINEXA uses **MongoDB** with Mongoose models defined in `server/index.js`.

### users
| Field | Type | Notes |
|-------|------|-------|
| `username` | String | Unique, required |
| `email` | String | Unique, required |
| `password` | String | bcrypt hashed |
| `riskTolerance` | String | Default `moderate` |
| `balance` | Number | Default `1000000` |

### transactions
| Field | Type | Notes |
|-------|------|-------|
| `userId` | ObjectId | Ref → User |
| `type` | String | `Buy` / `Sell` |
| `assetSymbol` | String | |
| `assetName` | String | |
| `amount` | Number | |
| `units` | Number | |
| `price` | Number | |
| `date` | Date | Default now |
| `status` | String | Default `Completed` |

### holdings
| Field | Type | Notes |
|-------|------|-------|
| `userId` | ObjectId | Ref → User |
| `symbol` | String | |
| `name` | String | |
| `units` | Number | |
| `avgPrice` | Number | |
| Unique index | `(userId, symbol)` | One holding row per asset per user |

---

## Troubleshooting

### Backend Connection Refused
**Error:** `ERR_CONNECTION_REFUSED`

**Solution:**
```bash
cd server
node index.js
```

### MongoDB Not Connected
- Confirm `MONGODB_URI` is set in `.env` / host env vars
- Hit `GET /api/health` and check `"database": "connected"`
- Verify Atlas IP allowlist / credentials

### Session Not Persisting
- Check browser `localStorage` for `finexa_token` and user payload
- Verify both servers are running
- Check browser console for CORS / 401 errors

### Frontend API URL Wrong After Deploy
- `VITE_API_URL` is baked in at **build** time — rebuild after changing it
- Ensure the value includes `/api`

### Build Errors
```bash
npm run build
# Fix TypeScript / import errors reported by tsc
```

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000

# Mac/Linux
lsof -i :5000
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install

cd server
rm -rf node_modules package-lock.json
npm install
```

---

## Quick Reference

### Common Commands
```bash
npm run dev                 # Start frontend
npm run build               # Production build
npm run preview             # Preview build
cd server && node index.js  # Start backend
cp .env.example .env        # Create local env file
```

### Key Files
- `src/App.tsx` – Routing
- `src/context/AuthContext.tsx` – Auth state
- `src/context/SimulationContext.tsx` – Trading state
- `src/services/api.ts` – Axios client (`VITE_API_URL`)
- `src/utils/formatCurrency.ts` – Compact ₦ formatting
- `src/components/simulator/*` – Growth simulator UI
- `server/index.js` – Backend server
- `.env.example` – Environment template

### State Management
- **Auth**: `useAuth()` – authentication
- **Simulation**: `useSimulation()` – trading state
- **Market**: `useMarket()` – market data

---

## Changelog

### 1.1.0 – July 23, 2026
- **High:** Projection chart Y-axis now scales dynamically through Millions, Billions, and Trillions
- **Medium:** Simulator sliders use larger keyboard step increments and show a green focus ring
- **Low:** Compact mobile chart tooltips to reduce collision on small screens (e.g. iPhone 12)
- Docs/README updated for MongoDB, simulator, and `.env.example`

### 1.0.0 – February 9, 2026
- Initial documentation release

---

**Crafted with precision for the next generation of investors.** 💎📈

*Last Updated: July 23, 2026 | Version 1.1.0*
