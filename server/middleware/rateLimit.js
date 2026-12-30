import crypto from 'node:crypto';

const buckets = new Map();

export function hashIp(req) {
  const ip =
    req.headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

export function rateLimit({ windowMs = 60_000, max = 20, keyPrefix = 'rl' } = {}) {
  return (req, res, next) => {
    const key = `${keyPrefix}:${hashIp(req)}`;
    const now = Date.now();
    const record = buckets.get(key);

    if (!record || record.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (record.count >= max) {
      return res.status(429).json({
        error: 'Too many requests. Please wait a moment before trying again.',
      });
    }

    record.count += 1;
    next();
  };
}
