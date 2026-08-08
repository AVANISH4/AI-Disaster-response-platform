# RescueSphere AI - Global Production-Ready AI Disaster Response Platform

RescueSphere AI is an enterprise-grade, full-stack AI-powered Disaster Response Platform designed for governments, emergency first responders (Police, Fire, Hospitals), NGOs, volunteers, and citizens. It facilitates real-time disaster detection, predictive risk simulation, live spatial mapping, multi-role incident management, emergency SOS broadcasting, and voice-assisted first-aid guidance.

---

## 🌟 Key Platform Features

- 🛸 **AI Disaster Detector**: Multi-modal vision analysis (Google Gemini API & local heuristics) that identifies floods, wildfires, earthquakes, chemical leaks, cyclones, and structural collapses from photos, videos, or audio descriptions. Calculates severity score (0-100), affected radius, structural damage estimates, and tactical action plans.
- 🚨 **Instant Emergency SOS**: Floating action button with location satellite broadcast, siren sound player, and instant socket alert to nearby responders.
- 🗺️ **Live Spatial Emergency Map**: Interactive Leaflet map with custom marker layers for Incidents, Hospitals (with bed availability), Safe Zones, Shelters, Police, Fire Stations, Heatmap layers, and Satellite mode toggle.
- 🎙️ **AI Voice Assistant & Chatbot**: Web Speech recognition and Text-To-Speech (TTS) audio output delivering offline-ready CPR drills, arterial bleeding first-aid, earthquake safety protocols, and multi-language support.
- 👥 **Multi-Role Operations Portals**: Specialized portals for 8 user roles:
  - **Citizen**: File incident reports, generate offline QR Rescue Cards, trigger SOS alerts.
  - **Volunteer**: Duty readiness switch, assigned missions queue, leaderboard, skill badges.
  - **Hospital**: Real-time bed occupancy sliders, ICU trauma surge beds, blood bank reserve matrix.
  - **Police & Fire Departments**: Fleet unit tracking, emergency call queue, tactical aerial drone feed.
  - **Government & Super Admin**: User role permissions matrix, incident verification, immutable audit logs.
- 📈 **AI Risk Predictions**: 72-hour predictive simulation models for flood inundation, wildfire spread vectors, cyclone landfall paths, and supply deficit points.
- 📊 **Executive Reports & Exports**: Operational dashboard summaries with PDF report generation (jsPDF/HTML canvas) and CSV data downloads.
- ⚡ **Realtime Socket.io Sync**: Instant broadcast of incident creation, hospital bed updates, resource stock changes, and emergency SOS alerts.

---

## 🛠️ Tech Stack

### Frontend (`client/`)
- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Glassmorphic UI Design System, Lucide Icons
- **State & Router**: Redux Toolkit, React Router v6
- **Realtime & Maps**: Socket.io Client, Leaflet & React-Leaflet
- **Analytics & Media**: Recharts, Canvas, Web Speech API, jsPDF, html2canvas

### Backend (`server/`)
- **Core**: Node.js, Express.js, TypeScript (MVC Architecture)
- **Database**: Mongoose (MongoDB Atlas) with In-Memory Mock Store Fallback
- **Realtime**: Socket.io Server
- **AI Integration**: Google Gemini 1.5/2.0 API & Vision Fallback Engine
- **Security & Performance**: JWT Auth, Helmet, Express Rate Limit, CORS, Multer
- **Testing**: Jest, Supertest

---

## 📁 Repository Structure

```
├── client/
│   ├── src/
│   │   ├── components/      # RoleSwitcher, Navbar, Sidebar, SOSButton, GlobeCanvas, QRRescueCard, DroneModal
│   │   ├── pages/           # LandingPage, DashboardPage, AIDetectorPage, LiveMapPage, IncidentReportPage, etc.
│   │   ├── services/        # api.ts (Axios), socket.ts (Socket.io), speech.ts (Web Speech API)
│   │   ├── store/           # Redux Toolkit slices (auth, incident)
│   │   ├── types/           # TypeScript interfaces
│   │   └── index.css        # Glassmorphism & Custom Tailwind CSS styles
│   └── vite.config.ts
├── server/
│   ├── src/
│   │   ├── config/          # db.ts, inMemoryDb.ts (In-memory DB Store)
│   │   ├── controllers/     # Auth, Incident, AI, Resource, Portal, Report
│   │   ├── middleware/      # authMiddleware (JWT & Role verification)
│   │   ├── models/          # User, Incident, Resource, Hospital, Volunteer, Shelter, Police, Fire
│   │   ├── routes/          # Express API Endpoints (/api/auth, /api/incidents, /api/ai, etc.)
│   │   ├── services/        # geminiService.ts, socketService.ts
│   │   ├── seed/            # seedData.ts (Database Seeder)
│   │   └── tests/           # api.test.ts (Jest Supertest integration tests)
│   ├── jest.config.js
│   └── tsconfig.json
├── docker-compose.yml
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### 1. Clone & Setup Client
```bash
cd client
npm install
npm run dev
```
Client active at: `http://localhost:5173`

### 2. Setup Server
```bash
cd server
npm install
npm run dev
```
Server active at: `http://localhost:5000`

### 3. Run Backend Integration Unit Tests
```bash
cd server
npm test
```

### 4. Docker Compose Deployment
```bash
docker-compose up --build
```

---

## 🛡️ License
Built for emergency management, disaster response agencies, and public safety worldwide.
