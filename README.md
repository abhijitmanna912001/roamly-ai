# Roamly AI

AI-powered travel planning app that turns a destination, budget, travel style, pace, and interests into a personalized itinerary with daily activities, budget guidance, packing tips, and a polished trip view.

## 🚀 Live Demo

| Service | Link |
| --- | --- |
| Frontend | https://roamly-ai-pi.vercel.app/ |
| Backend API | https://roamly-ai.onrender.com |
| Health Check | https://roamly-ai.onrender.com/health |

## ✨ Features

- AI-generated trip itineraries powered by Google Gemini
- Interactive trip builder with destination, duration, budget, pace, companions, and interests
- Detailed itinerary view with day-by-day activities, travel tips, costs, and timing
- Saved trips, discovery, profile, notifications, and AI concierge UI flows
- Responsive React interface with modern travel-focused visuals
- Express REST API with health check, itinerary generation, and saved-trip endpoints

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| AI | Google Gemini via `@google/genai` |
| Deployment | Vercel frontend, Render backend |
| Tooling | Oxlint, npm |

## 📦 Getting Started

### 1. Clone and install

```bash
git clone <repo-url>
cd roamly-ai
npm install
cd server && npm install
```

### 2. Configure environment variables

Create a frontend `.env.local` in the project root:

```env
VITE_API_URL=https://roamly-ai.onrender.com
```

Create a backend `.env` inside `server/`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=4000
FRONTEND_URL=https://roamly-ai-pi.vercel.app
```

### 3. Run locally

Frontend:

```bash
npm run dev
```

Backend:

```bash
cd server
npm run dev
```

## 🔐 Environment Variables

| App | Variable | Purpose |
| --- | --- | --- |
| Frontend | `VITE_API_URL` | Backend API base URL used by the Vite app |
| Backend | `GEMINI_API_KEY` | Google Gemini API key for itinerary generation |
| Backend | `PORT` | Server port |
| Backend | `FRONTEND_URL` | Allowed frontend origin for CORS |

## 🧭 API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Backend health check |
| `POST` | `/api/itineraries/generate` | Generate an AI itinerary |
| `GET` | `/api/itineraries/:id` | Fetch an itinerary |
| `PUT` | `/api/itineraries/:id` | Update an itinerary |
| `GET` | `/api/trips` | List saved trips |
| `POST` | `/api/trips` | Save a trip |

## 🔮 Future Improvements

- Add persistent database storage for users, trips, and itineraries
- Add authentication and user-specific saved trips
- Improve itinerary editing and PDF export workflows
- Add automated tests for API routes and core UI flows

## 🙌 Credits

Built as a full-stack AI travel planning project using React, Express, TypeScript, and Google Gemini.
