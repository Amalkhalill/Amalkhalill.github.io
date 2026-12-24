import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { config } from './config.js';
import { errorHandler, notFound } from './middleware/errors.js';
import { adminRoutes } from './routes/admin.js';
import { publicRoutes } from './routes/public.js';

export function createApp() {
  const app = express();
  app.set('trust proxy', 1); // the host's proxy passes the visitor's address, used by the rate limits
  app.use(helmet());
  app.use(cors({ origin: config.allowedOrigins }));
  app.use(express.json({ limit: '50kb' }));

  app.get('/', (req, res) => res.json({ name: 'Portfolio API', content: '/api/content' }));
  app.use('/api/admin', adminRoutes());
  app.use('/api', publicRoutes());
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
