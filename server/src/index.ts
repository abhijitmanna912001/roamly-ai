import express from 'express';
import cors from 'cors';
import itineraryRoutes from './routes/itineraryRoutes.js';
import tripRoutes from './routes/tripRoutes.js';
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "*",
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Request logger
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Health check
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'OK',
    service: 'Roamly AI Express Backend',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/itineraries', itineraryRoutes);
app.use('/api/trips', tripRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Roamly AI Express Backend running on http://localhost:${PORT}`);
  console.log(`- Health Check: http://localhost:${PORT}/health`);
  console.log(`- Generate Itinerary: POST http://localhost:${PORT}/api/itineraries/generate`);
  console.log(`- Update Itinerary: PUT http://localhost:${PORT}/api/itineraries/:id`);
  console.log(`- Save Trip: POST http://localhost:${PORT}/api/trips`);
  console.log(`- Get Saved Trips: GET http://localhost:${PORT}/api/trips`);
});
