import express from 'express';
import cors from 'cors';
import { jobsRouter } from './routes/jobs.router';
import { authRouter } from './routes/auth.router';
import { profileRouter } from './routes/profile.router';
import { liveJobsRouter } from './routes/livejobs.router';
import { requireAuth } from './middleware/auth';
import { errorHandler } from './middleware/errorHandler';

export function createApp(): express.Application {
  const app = express();

  const allowedOrigins = [
    'http://localhost:3000',
    process.env.VITE_ALLOWED_ORIGIN,
  ].filter(Boolean) as string[];

  app.use(cors({
    origin(origin, callback) {
      // allow non-browser requests (curl, Postman) and listed origins
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: origin '${origin}' not allowed`));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: false,
  }));

  app.use(express.json({ limit: '2mb' }));

  // Health check
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  app.use('/api/auth',      authRouter);
  app.use('/api/jobs',      requireAuth, jobsRouter);
  app.use('/api/profile',   requireAuth, profileRouter);
  app.use('/api/live-jobs', liveJobsRouter); // public — proxies external RSS/APIs

  // 404 for unknown routes
  app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

  // Error handler must be last
  app.use(errorHandler);

  return app;
}
