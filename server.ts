import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

import { authRouter } from './server/routes/auth.js';
import { servicesRouter } from './server/routes/services.js';
import { workersRouter } from './server/routes/workers.js';
import { matchingRouter } from './server/routes/matching.js';
import { bookingsRouter } from './server/routes/bookings.js';
import { emergencyRouter } from './server/routes/emergency.js';
import { paymentsRouter } from './server/routes/payments.js';
import { reviewsRouter } from './server/routes/reviews.js';
import { apartmentsRouter } from './server/routes/apartments.js';
import { cooperativesRouter } from './server/routes/cooperatives.js';
import { adminRouter } from './server/routes/admin.js';
import { aiRouter } from './server/routes/ai.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Basic request logger
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path}`);
    }
    next();
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'CoServe Cooperative Platform',
      tagline: 'Cheap. Trusted. Professional.',
      timestamp: new Date().toISOString()
    });
  });

  // API Routes
  app.use('/api/auth', authRouter);
  app.use('/api/services', servicesRouter);
  app.use('/api/workers', workersRouter);
  app.use('/api/matching', matchingRouter);
  app.use('/api/bookings', bookingsRouter);
  app.use('/api/emergency', emergencyRouter);
  app.use('/api/payments', paymentsRouter);
  app.use('/api/reviews', reviewsRouter);
  app.use('/api/apartments', apartmentsRouter);
  app.use('/api/cooperatives', cooperativesRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api/ai', aiRouter);

  // Vite middleware for development / static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[CoServe] Server running at http://0.0.0.0:${PORT}`);
    console.log(`[CoServe] Database: MySQL compatibility mode active (relational state loaded)`);
  });
}

startServer().catch(err => {
  console.error('[CoServe] Server startup failed:', err);
  process.exit(1);
});
