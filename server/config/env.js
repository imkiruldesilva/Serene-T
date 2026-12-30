import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../..');

dotenv.config({ path: path.join(rootDir, '.env') });

export const env = {
  rootDir,
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  siteUrl: process.env.SITE_URL || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || '',
  adminUsername: process.env.ADMIN_USERNAME || '',
  adminPassword: process.env.ADMIN_PASSWORD || '',
  dbPath: path.resolve(rootDir, process.env.DB_PATH || './database/serene.sqlite'),
  uploadsDir: path.join(rootDir, 'server', 'uploads'),
  publicImagesDir: path.join(rootDir, 'public', 'images'),
};

if (!env.jwtSecret || env.jwtSecret.length < 24) {
  console.warn('[security] JWT_SECRET is missing or short in .env; using ephemeral session secret.');
  env.jwtSecret = `ephemeral-${process.pid}-${Date.now()}-${Math.random().toString(36)}`;
}
