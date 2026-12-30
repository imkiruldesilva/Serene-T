import multer from 'multer';
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { env } from '../config/env.js';

fs.mkdirSync(env.uploadsDir, { recursive: true });

const storage = multer.memoryStorage();

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/avif',
]);

export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: 8 * 1024 * 1024, // 8MB max per image
    files: 12,
  },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME.has(file.mimetype)) {
      return cb(new Error('Only JPG, PNG, WebP, and AVIF images are allowed.'));
    }
    cb(null, true);
  },
});

export async function processImageToWebp(file, subfolder = 'media', maxWidth = 1920) {
  const targetDir = path.join(env.uploadsDir, subfolder);
  fs.mkdirSync(targetDir, { recursive: true });

  const id = `${Date.now()}-${crypto.randomBytes(5).toString('hex')}`;
  const filename = `${id}.webp`;
  const outputPath = path.join(targetDir, filename);

  await sharp(file.buffer)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82, effort: 4 })
    .toFile(outputPath);

  return `/uploads/${subfolder}/${filename}`;
}
