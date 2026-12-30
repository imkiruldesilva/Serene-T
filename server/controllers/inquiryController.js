import { db } from '../db/database.js';

function formatInquiry(row) {
  return {
    id: row.id,
    type: row.type,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    country: row.country,
    adults: row.adults,
    children: row.children,
    selectedTour: row.selected_tour,
    arrivalDate: row.arrival_date,
    departureDate: row.departure_date,
    days: row.days,
    nights: row.nights,
    subject: row.subject,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function parseIsoDateOnly(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ''))) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function getTodayUtcDate() {
  // Sri Lanka is UTC+05:30; align future date boundary with Sri Lanka standard day or server local day
  const now = new Date();
  const sriLankaOffsetMs = 5.5 * 60 * 60 * 1000;
  const slNow = new Date(now.getTime() + sriLankaOffsetMs);
  return new Date(Date.UTC(slNow.getUTCFullYear(), slNow.getUTCMonth(), slNow.getUTCDate()));
}

export function submitBookingInquiry(req, res) {
  const body = req.body || {};
  const fullName = String(body.fullName || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const country = String(body.country || '').trim();
  const adults = Number(body.adults);
  const children = Number(body.children ?? 0);
  const selectedTour = String(body.selectedTour || '').trim();
  const arrivalDateStr = String(body.arrivalDate || '').trim();
  const departureDateStr = String(body.departureDate || '').trim();
  const message = String(body.requirements || body.message || '').trim();

  if (fullName.length < 2) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (phone.length < 6) {
    return res.status(400).json({ error: 'Please enter a valid WhatsApp or contact number.' });
  }
  if (country.length < 2) {
    return res.status(400).json({ error: 'Please enter your country of residence.' });
  }
  if (!Number.isInteger(adults) || adults < 1 || adults > 50) {
    return res.status(400).json({ error: 'Number of adults must be at least 1.' });
  }
  if (!Number.isInteger(children) || children < 0 || children > 50) {
    return res.status(400).json({ error: 'Number of children cannot be negative.' });
  }
  if (!selectedTour) {
    return res.status(400).json({ error: 'Please select a tour or choose Custom Sri Lanka Tour.' });
  }

  const arrivalUtc = parseIsoDateOnly(arrivalDateStr);
  const departureUtc = parseIsoDateOnly(departureDateStr);
  if (!arrivalUtc || !departureUtc) {
    return res.status(400).json({ error: 'Please select valid arrival and departure dates.' });
  }

  const todayUtc = getTodayUtcDate();
  const tomorrowUtc = new Date(todayUtc.getTime() + 24 * 60 * 60 * 1000);

  if (arrivalUtc.getTime() < tomorrowUtc.getTime()) {
    return res.status(400).json({
      error: 'Arrival date must be in the future (minimum tomorrow). Past and same-day arrivals are not accepted.',
    });
  }

  if (departureUtc.getTime() <= arrivalUtc.getTime()) {
    return res.status(400).json({
      error: 'Departure date must be strictly later than the arrival date.',
    });
  }

  const nights = Math.round((departureUtc.getTime() - arrivalUtc.getTime()) / (24 * 60 * 60 * 1000));
  const days = nights + 1;

  const info = db
    .prepare(
      `INSERT INTO inquiries (
        type, full_name, email, phone, country, adults, children, selected_tour,
        arrival_date, departure_date, days, nights, message, status
      ) VALUES ('booking', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`
    )
    .run(
      fullName,
      email,
      phone,
      country,
      adults,
      children,
      selectedTour,
      arrivalDateStr,
      departureDateStr,
      days,
      nights,
      message
    );

  const created = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({
    message:
      'Your tour inquiry has been received! Please note that your booking is not yet confirmed — our Sri Lanka travel specialists will contact you promptly to confirm availability and tailor your itinerary.',
    inquiry: formatInquiry(created),
  });
}

export function submitContactInquiry(req, res) {
  const body = req.body || {};
  const fullName = String(body.name || body.fullName || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const subject = String(body.subject || 'General Travel Inquiry').trim();
  const message = String(body.message || '').trim();

  if (fullName.length < 2) {
    return res.status(400).json({ error: 'Please enter your name.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (phone.length < 6) {
    return res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
  }
  if (message.length < 10) {
    return res.status(400).json({ error: 'Please write a message (at least 10 characters).' });
  }

  const info = db
    .prepare(
      `INSERT INTO inquiries (type, full_name, email, phone, subject, message, status)
       VALUES ('contact', ?, ?, ?, ?, ?, 'new')`
    )
    .run(fullName, email, phone, subject, message);

  const created = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({
    message:
      'Thank you for contacting Serene Srilanka Tours! Your message has been saved and our Moragalla team will respond shortly.',
    inquiry: formatInquiry(created),
  });
}

export function listAdminInquiries(req, res) {
  const { type = 'all', status = 'all' } = req.query;
  let query = 'SELECT * FROM inquiries WHERE 1=1';
  const params = [];
  if (type && type !== 'all') {
    query += ' AND type = ?';
    params.push(String(type));
  }
  if (status && status !== 'all') {
    query += ' AND status = ?';
    params.push(String(status));
  }
  query += ' ORDER BY id DESC';

  const rows = db.prepare(query).all(...params);
  res.json(rows.map(formatInquiry));
}

export function updateInquiryStatus(req, res) {
  const id = Number(req.params.id);
  const { status } = req.body || {};
  if (!['new', 'contacted', 'completed'].includes(status)) {
    return res.status(400).json({ error: 'Invalid inquiry status.' });
  }

  const existing = db.prepare('SELECT id FROM inquiries WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }

  db.prepare("UPDATE inquiries SET status = ?, updated_at = datetime('now') WHERE id = ?").run(
    status,
    id
  );
  const updated = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(id);
  res.json(formatInquiry(updated));
}

export function deleteInquiry(req, res) {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT id FROM inquiries WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }
  db.prepare('DELETE FROM inquiries WHERE id = ?').run(id);
  res.json({ message: 'Inquiry deleted successfully.' });
}

export function getDashboardStats(req, res) {
  const totalInquiries = db.prepare('SELECT COUNT(*) AS count FROM inquiries').get().count;
  const bookingInquiries = db
    .prepare("SELECT COUNT(*) AS count FROM inquiries WHERE type = 'booking'")
    .get().count;
  const contactInquiries = db
    .prepare("SELECT COUNT(*) AS count FROM inquiries WHERE type = 'contact'")
    .get().count;
  const newInquiries = db
    .prepare("SELECT COUNT(*) AS count FROM inquiries WHERE status = 'new'")
    .get().count;
  const totalTours = db.prepare('SELECT COUNT(*) AS count FROM tours').get().count;
  const totalDestinations = db.prepare('SELECT COUNT(*) AS count FROM destinations').get().count;
  const totalGalleryImages = db.prepare('SELECT COUNT(*) AS count FROM gallery_images').get().count;
  const totalReviews = db.prepare('SELECT COUNT(*) AS count FROM reviews').get().count;
  const pendingReviews = db
    .prepare("SELECT COUNT(*) AS count FROM reviews WHERE status = 'pending'")
    .get().count;

  res.json({
    totalInquiries,
    bookingInquiries,
    contactInquiries,
    newInquiries,
    totalTours,
    totalDestinations,
    totalGalleryImages,
    totalReviews,
    pendingReviews,
  });
}
