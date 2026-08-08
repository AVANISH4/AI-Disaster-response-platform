import express, { Request, Response } from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import { connectDB } from './config/db';
import { initSocketIO } from './services/socketService';

import authRoutes from './routes/authRoutes';
import incidentRoutes from './routes/incidentRoutes';
import aiRoutes from './routes/aiRoutes';
import resourceRoutes from './routes/resourceRoutes';
import portalRoutes from './routes/portalRoutes';
import reportRoutes from './routes/reportRoutes';

dotenv.config();

const app = express();
const httpServer = http.createServer(app);

// Security & Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);

// Initialize Socket.io
initSocketIO(httpServer);

// Connect Database
connectDB();

// API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/portals', portalRoutes);
app.use('/api/reports', reportRoutes);

app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    system: 'RescueSphere AI Production API Server',
    timestamp: new Date().toISOString(),
  });
});

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  httpServer.listen(PORT, () => {
    console.log(`🚀 RescueSphere AI Server active on port http://localhost:${PORT}`);
  });
}

export default app;
