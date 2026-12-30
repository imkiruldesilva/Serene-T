import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const ADMIN_COOKIE_NAME = 'serene_admin_token';

export function signAdminToken(payload) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: '12h' });
}

export function setAuthCookie(res, token) {
  res.cookie(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProd,
    maxAge: 12 * 60 * 60 * 1000,
    path: '/',
  });
}

export function clearAuthCookie(res) {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProd,
    path: '/',
  });
}

export function requireAdmin(req, res, next) {
  const bearer = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : null;
  const token = req.cookies?.[ADMIN_COOKIE_NAME] || bearer;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    if (!decoded || decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden.' });
    }
    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Session expired or invalid. Please log in again.' });
  }
}
