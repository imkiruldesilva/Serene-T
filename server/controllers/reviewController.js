import { db } from '../db/database.js';
import { hashIp } from '../middleware/rateLimit.js';
import { processImageToWebp } from '../middleware/upload.js';

function formatReview(row) {
  return {
    id: row.id,
    customerName: row.customer_name,
    country: row.country,
    rating: row.rating,
    description: row.description,
    profileImage: row.profile_image || '',
    status: row.status,
    createdAt: row.created_at,
  };
}

export function listPublicReviews(req, res) {
  const rows = db
    .prepare("SELECT * FROM reviews WHERE status = 'approved' ORDER BY id DESC")
    .all();
  res.json(rows.map(formatReview));
}

export function listAdminReviews(req, res) {
  const { status = 'all' } = req.query;
  const rows =
    status && status !== 'all'
      ? db.prepare('SELECT * FROM reviews WHERE status = ? ORDER BY id DESC').all(String(status))
      : db.prepare('SELECT * FROM reviews ORDER BY id DESC').all();
  res.json(rows.map(formatReview));
}

export async function submitReview(req, res) {
  try {
    const body = req.body || {};

    // Honeypot anti-spam trap
    if (body.website && String(body.website).trim() !== '') {
      return res.status(400).json({ error: 'Invalid submission detected.' });
    }

    const customerName = String(body.customerName || '').trim();
    const country = String(body.country || '').trim();
    const rating = Number(body.rating);
    const description = String(body.description || '').trim();

    if (customerName.length < 2 || customerName.length > 80) {
      return res.status(400).json({ error: 'Please provide your name (2–80 characters).' });
    }
    if (country.length < 2 || country.length > 80) {
      return res.status(400).json({ error: 'Please provide your country.' });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Please select a star rating between 1 and 5.' });
    }
    if (description.length < 15 || description.length > 1200) {
      return res
        .status(400)
        .json({ error: 'Review description must be between 15 and 1200 characters.' });
    }

    const ipHash = hashIp(req);
    const recentDuplicate = db
      .prepare(
        `SELECT id FROM reviews
         WHERE ip_hash = ?
           AND (lower(description) = lower(?) OR datetime(created_at) > datetime('now', '-10 minutes'))`
      )
      .get(ipHash, description);

    if (recentDuplicate) {
      return res.status(429).json({
        error: 'A review was recently submitted from your connection. Please wait before submitting another.',
      });
    }

    let profileImage = '';
    if (req.file) {
      profileImage = await processImageToWebp(req.file, 'reviews', 400);
    }

    const info = db
      .prepare(
        `INSERT INTO reviews (customer_name, country, rating, description, profile_image, status, ip_hash)
         VALUES (?, ?, ?, ?, ?, 'pending', ?)`
      )
      .run(customerName, country, rating, description, profileImage, ipHash);

    const created = db.prepare('SELECT * FROM reviews WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json({
      message:
        'Thank you for sharing your experience! Your review has been submitted and will appear publicly once approved by our team.',
      review: formatReview(created),
    });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to submit review.' });
  }
}

export function updateAdminReview(req, res) {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM reviews WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Review not found.' });
  }

  const body = req.body || {};
  const allowedStatus = ['pending', 'approved', 'rejected'];
  const status =
    body.status && allowedStatus.includes(body.status) ? body.status : existing.status;
  const rating =
    body.rating !== undefined && Number(body.rating) >= 1 && Number(body.rating) <= 5
      ? Number(body.rating)
      : existing.rating;

  db.prepare(
    `UPDATE reviews SET
      customer_name = ?, country = ?, rating = ?, description = ?, status = ?
     WHERE id = ?`
  ).run(
    body.customerName !== undefined ? String(body.customerName).trim() : existing.customer_name,
    body.country !== undefined ? String(body.country).trim() : existing.country,
    rating,
    body.description !== undefined ? String(body.description).trim() : existing.description,
    status,
    id
  );

  const updated = db.prepare('SELECT * FROM reviews WHERE id = ?').get(id);
  res.json(formatReview(updated));
}

export function deleteReview(req, res) {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT id FROM reviews WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Review not found.' });
  }
  db.prepare('DELETE FROM reviews WHERE id = ?').run(id);
  res.json({ message: 'Review deleted successfully.' });
}
