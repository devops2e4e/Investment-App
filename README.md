# 💎 FINEXA – Investment Simulation Platform

**Finexa** is a premium investment simulation platform for educational portfolio management and market analysis. Practice trading with virtual capital, explore markets, and project long-term growth with the investment simulator.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178c6.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-4.1.18-38bdf8.svg)

**Repository:** [devops2e4e/Investment-App](https://github.com/devops2e4e/Investment-App)

---

## ✨ Features

- 🚀 **Interactive Dashboard** – Net worth, portfolio performance, and recent transactions
- 📊 **Advanced Analytics** – Charts for performance, allocation, and price history
- 🔍 **Market Discovery** – Stocks, crypto, and ETFs with live-style market ticker
- 📈 **Growth Simulator** – Compound-growth projections with dynamic Y-axis scaling (M / B / T)
- ⚡ **Virtual Trading** – Safe sandbox with holdings, fees, and full history
- 🎭 **Premium UI/UX** – Framer Motion animations and Lucide icons
- 📱 **Responsive** – Desktop and mobile layouts, compact chart tooltips on small screens
- ⌨️ **Accessible Controls** – Simulator sliders with larger keyboard steps and focus rings
- 🔐 **Secure Auth** – JWT sessions with persistence

---

## 🛠️ Tech Stack

### Frontend
- **React 19.2** + **TypeScript 5.9**
- **Vite 7.2** – Build tooling
- **Tailwind CSS 4.1** – Styling
- **Framer Motion 12** – Motion
- **Recharts 3.7** – Charts
- **React Router 7.13** – Routing

### Backend
- **Node.js** + **Express 5.2**
- **MongoDB** (Mongoose 8) – Persistence
- **JWT 9.0** – Authentication
- **bcryptjs 3.0** – Password hashing

---

## 🔐 Environment setup (`.env.example`)

Copy the example file, then edit values for your machine or deployment:

```bash
cp .env.example .env
```

Contents of [`.env.example`](./.env.example):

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

| Variable | Used by | Required | Description |
|----------|---------|----------|-------------|
| `VITE_API_URL` | Frontend (Vite) | Recommended | API base URL (must include `/api`). Falls back to `/api` if empty. |
| `MONGODB_URI` | Backend | **Yes** | MongoDB Atlas / self-hosted connection string |
| `SECRET_KEY` | Backend | Optional | JWT signing secret (server has a local fallback) |

> Set `MONGODB_URI` before starting the backend. Without it, the API will log a critical connection error.

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18.x or higher recommended)
- npm
- A MongoDB database (Atlas or local)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   cd server && npm install && cd ..
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Then set `MONGODB_URI` and optionally `VITE_API_URL=http://localhost:5000/api`.

3. **Run the application**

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

4. **Open your browser**  
   Go to `http://localhost:5173`, sign up, and start trading with **₦1,000,000** virtual balance.

---

## 📚 Documentation

Full API reference, schema notes, architecture, deployment, and troubleshooting:

**See [DOCUMENTATION.md](./DOCUMENTATION.md)**

---

## 📁 Project Structure

```
FINEXA INVESTMENT APP/
├── src/
│   ├── components/
│   │   ├── dashboard/     # Holdings, allocation, invest modal
│   │   ├── layout/        # Header, sidebar, layouts
│   │   ├── market/        # Ticker, asset cards, price charts
│   │   ├── simulator/     # Projection chart + slider controls
│   │   └── ui/            # Shared UI (logo, tooltips)
│   ├── context/           # Auth, market, simulation state
│   ├── pages/             # Public + dashboard pages
│   ├── services/          # API client + asset helpers
│   ├── utils/             # Formatters (compact Naira M/B/T)
│   ├── App.tsx
│   └── main.tsx
├── server/
│   ├── index.js           # Express + MongoDB API
│   └── package.json
├── .env.example           # Environment variable template
├── DOCUMENTATION.md
└── README.md
```

---

## 🎯 Key Features Explained

### Virtual Trading
Start with **₦1,000,000** virtual balance and practice buying/selling without real risk.

### Growth Simulator (`/simulator`)
Adjust deposit, monthly top-ups, duration, and risk profile. The projection chart Y-axis scales dynamically through **Millions (M)**, **Billions (B)**, and **Trillions (T)**. Keyboard users get larger slider steps and a green focus ring for accessibility.

### Portfolio Management
Track holdings, P/L, and full transaction history from the dashboard.

### Responsive Design
Mobile-first layouts with compact chart tooltips on small viewports (e.g. iPhone 12) to reduce overlap with legends and data points.

---

## 🔒 Security

- ✅ Password hashing with bcrypt
- ✅ JWT authentication
- ✅ Parameterized MongoDB queries via Mongoose
- ✅ CORS configuration
- ✅ Session persistence in `localStorage`

---

## 📱 Mobile Features

- **Scroll Lock** – Body scroll disabled when mobile menu is open
- **Touch-Optimized** – Large tap targets and smooth gestures
- **Adaptive Navigation** – Different layouts for mobile/desktop
- **Compact Chart Tooltips** – Smaller overlays on narrow screens

---

## 🚀 Deployment

### 1. Configure Environment Variables
Use `.env.example` as the template. For production frontend builds, set:

```bash
VITE_API_URL=https://investmentapi.e4eweb.space/api
```

Backend hosts need `MONGODB_URI` (and preferably a strong `SECRET_KEY`).

### 2. Deploy Frontend (Vercel)
1. Push to GitHub.
2. Import the project in Vercel.
3. Add `VITE_API_URL` under Environment Variables.
4. Deploy (`npm run build` / publish `dist`).

### 3. Deploy Frontend (Netlify)
- Build command: `npm run build`
- Publish directory: `dist`
- Env: `VITE_API_URL`

### Backend Deployment
Deploy `server/` to a Node host (Render, etc.), set `MONGODB_URI` / `SECRET_KEY` / `PORT`, then point the frontend `VITE_API_URL` at that API.

> **Integration note:** The frontend reads `VITE_API_URL` at build time. Redeploy the frontend after changing it.

Also see `render.yaml` and `Dockerfile` in the repo root for containerized / Render setups.

---

## 🐛 Troubleshooting

### Backend Connection Error
```bash
cd server
node index.js
```
Confirm `MONGODB_URI` is set and MongoDB is reachable. Check `GET /api/health`.

### Session Not Persisting
- Check `localStorage` for `finexa_token`
- Verify AuthContext session restoration

More detail: [DOCUMENTATION.md – Troubleshooting](./DOCUMENTATION.md#troubleshooting)

---

## 📊 Data Model (MongoDB)

- **users** – Accounts and balances
- **transactions** – Trading history
- **holdings** – Current portfolio positions

Full details in [DOCUMENTATION.md](./DOCUMENTATION.md#database-schema)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.

---

## 📞 Support

- 📖 [Full Documentation](./DOCUMENTATION.md)
- 🐛 [Report Issues](https://github.com/devops2e4e/Investment-App/issues)

---

## 🎯 Roadmap

- [ ] Real-time WebSocket price updates
- [ ] Advanced charting with TradingView
- [ ] Portfolio analytics and insights
- [ ] Social trading features
- [ ] Mobile app (React Native)
- [ ] Multi-currency support
- [ ] AI-powered investment suggestions

---

**Crafted with precision for the next generation of investors.** 💎📈

*Last Updated: July 23, 2026*
