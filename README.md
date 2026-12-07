# MarketMate AI

**Smart AI Marketing Assistant for Small Business Owners** — built for cafés, local shops, restaurants, clothing boutiques, and home businesses with zero technical jargon.

## Features
- **Guided Onboarding & Business Profile** — 4-step wizard with progress bar to personalize every AI recommendation.
- **Product & Menu Manager** — Add/edit/delete items with prices, categories, and 1-click "Write Post".
- **AI Content Writer** — Generates Instagram, Facebook, and WhatsApp captions, hashtags, promo lines, best posting times, and photo tips with Copy, Regenerate, and Save.
- **14-Day Campaign Planner** — Visual timeline and card view with budgets, channels, and step-by-step action checklists.
- **Customer Segmentation Dashboard** — AI-identified buyer groups with interactive Recharts Donut chart and tailored messaging angles.
- **Offers & Discounts Recommender** — Profit-safe BOGO, Combo, Loyalty, and Festival Deal ideas with promo codes and margin tips.
- **Analytics Dashboard** — Reach, engagement, clicks, orders, and ROI with 7d/30d/90d filters and Line, Bar, and Pie charts.
- **AI Marketing Doctor (Signature Feature)** — Diagnoses campaign metrics, renders an animated 0–100 Health Score gauge, highlights problems in plain English, and prescribes actionable fixes.
- **Instant Demo Mode + Firebase Auth/Firestore** — Works immediately via **"Try demo account"** or connects to Firebase Auth + Firestore and Gemini API when keys are provided.

---

## Folder Structure

```text
DEMO/
├── .env.example
├── README.md
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── models/
│   │   └── schemas.py
│   └── services/
│       ├── gemini_service.py
│       └── firestore_service.py
└── frontend/
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── firebase.js
        ├── data/sampleData.js
        ├── services/api.js
        ├── context/
        │   ├── AuthContext.jsx
        │   ├── BusinessContext.jsx
        │   ├── ThemeContext.jsx
        │   └── ToastContext.jsx
        ├── components/
        │   ├── layout/
        │   │   ├── AppLayout.jsx
        │   │   ├── Navbar.jsx
        │   │   └── ProtectedRoute.jsx
        │   └── ui/
        │       ├── AIThinkingLoader.jsx
        │       ├── AnimatedCounter.jsx
        │       ├── EmptyState.jsx
        │       ├── GlassCard.jsx
        │       ├── PageTransition.jsx
        │       ├── ScrollReveal.jsx
        │       └── Tooltip.jsx
        └── pages/
            ├── LandingPage.jsx
            ├── LoginPage.jsx
            └── app/
                ├── DashboardHome.jsx
                ├── OnboardingProfile.jsx
                ├── ProductInput.jsx
                ├── ContentGenerator.jsx
                ├── CampaignPlanner.jsx
                ├── CustomerSegmentation.jsx
                ├── OffersRecommender.jsx
                ├── AnalyticsDashboard.jsx
                └── MarketingDoctor.jsx
```

---

## Setup Instructions

### 1. Environment Variables
Copy `.env.example` to `backend/.env` and `frontend/.env` and fill in your keys (optional — the app includes built-in Demo Mode and resilient fallbacks so everything runs smoothly even without API keys):

```bash
cp .env.example backend/.env
cp .env.example frontend/.env
```

### 2. Run the FastAPI Backend
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
API docs will be available at `http://localhost:8000/docs`.

### 3. Run the React + Vite Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser and click **"Try Live Demo Instantly"** or **"Try Demo Account"** on the login page!
