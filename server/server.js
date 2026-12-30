import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import fs from 'node:fs';
import path from 'node:path';
import { env } from './config/env.js';
import { seedDatabase } from './db/seed.js';
import apiRouter from './routes/api.js';
import { serveSitemap } from './controllers/sitemapController.js';

const app = express();

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);

app.use(
  cors({
    origin: env.isProd ? [env.frontendUrl, env.siteUrl] : true,
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Serve uploaded WebP media
app.use('/uploads', express.static(env.uploadsDir, { maxAge: '7d' }));

// Dynamic SEO sitemap
app.get('/sitemap.xml', serveSitemap);

// API routes
app.use('/api', apiRouter);

// Error handler for Multer & API
app.use((err, req, res, next) => {
  if (err) {
    const status = err.status || (err.name === 'MulterError' ? 400 : 500);
    return res.status(status).json({ error: err.message || 'Server error occurred.' });
  }
  next();
});

// Serve built SPA in production
const distDir = path.join(env.rootDir, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { maxAge: '1d' }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

await seedDatabase();

app.listen(env.port, () => {
  console.log(`[Serene API] Listening on http://localhost:${env.port} (${env.nodeEnv})`);
});
