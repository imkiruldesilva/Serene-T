import { db, parseJsonArray, slugify } from '../db/database.js';
import { processImageToWebp } from '../middleware/upload.js';

function formatTour(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    days: row.days,
    nights: row.nights,
    shortDescription: row.short_description,
    description: row.description,
    category: row.category,
    mainImage: row.main_image,
    galleryImages: parseJsonArray(row.gallery_images),
    highlights: parseJsonArray(row.highlights),
    destinations: parseJsonArray(row.destinations),
    stops: parseJsonArray(row.stops),
    itinerary: parseJsonArray(row.itinerary),
    priceText: row.price_text || '',
    additionalInfo: row.additional_info || '',
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function parseListField(val) {
  if (Array.isArray(val)) return val;
  if (!val) return [];
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (trimmed.startsWith('[')) {
      return parseJsonArray(trimmed);
    }
    return trimmed
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function parseItineraryField(val) {
  if (Array.isArray(val)) return val;
  if (!val) return [];
  if (typeof val === 'string') {
    const parsed = parseJsonArray(val);
    if (parsed.length) return parsed;
  }
  return [];
}

export function listPublicTours(req, res) {
  const { search = '', category = '', destination = '', featured } = req.query;
  const rows = db
    .prepare('SELECT * FROM tours WHERE published = 1 ORDER BY featured DESC, id ASC')
    .all();
  let tours = rows.map(formatTour);

  if (search) {
    const q = String(search).toLowerCase();
    tours = tours.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.destinations.some((d) => d.toLowerCase().includes(q)) ||
        t.stops.some((s) => s.toLowerCase().includes(q))
    );
  }
  if (category && category !== 'All') {
    tours = tours.filter((t) => t.category.toLowerCase() === String(category).toLowerCase());
  }
  if (destination && destination !== 'All') {
    const d = String(destination).toLowerCase();
    tours = tours.filter(
      (t) =>
        t.destinations.some((item) => item.toLowerCase().includes(d)) ||
        t.stops.some((item) => item.toLowerCase().includes(d))
    );
  }
  if (featured === 'true') {
    tours = tours.filter((t) => t.featured);
  }

  res.json(tours);
}

export function getTourBySlug(req, res) {
  const row = db
    .prepare('SELECT * FROM tours WHERE slug = ? AND published = 1')
    .get(req.params.slug);
  if (!row) {
    return res.status(404).json({ error: 'Tour not found.' });
  }
  res.json(formatTour(row));
}

export function listAdminTours(req, res) {
  const rows = db.prepare('SELECT * FROM tours ORDER BY id DESC').all();
  res.json(rows.map(formatTour));
}

function makeUniqueSlug(base, excludeId = null) {
  let candidate = slugify(base) || `tour-${Date.now()}`;
  let suffix = 1;
  while (true) {
    const existing = excludeId
      ? db.prepare('SELECT id FROM tours WHERE slug = ? AND id != ?').get(candidate, excludeId)
      : db.prepare('SELECT id FROM tours WHERE slug = ?').get(candidate);
    if (!existing) return candidate;
    suffix += 1;
    candidate = `${slugify(base)}-${suffix}`;
  }
}

export async function createTour(req, res) {
  try {
    const body = req.body || {};
    const title = String(body.title || '').trim();
    const days = Number(body.days);
    const nights = Number(body.nights);

    if (!title || !Number.isFinite(days) || days < 1 || !Number.isFinite(nights) || nights < 0) {
      return res.status(400).json({ error: 'Title, valid days, and nights are required.' });
    }

    let mainImage = String(body.mainImage || '').trim();
    if (req.files?.mainImage?.[0]) {
      mainImage = await processImageToWebp(req.files.mainImage[0], 'tours', 1600);
    }
    if (!mainImage) {
      mainImage = '/images/sigiriya.webp';
    }

    let galleryImages = parseListField(body.galleryImages);
    if (req.files?.galleryImages?.length) {
      for (const file of req.files.galleryImages) {
        galleryImages.push(await processImageToWebp(file, 'tours', 1600));
      }
    }

    const slug = makeUniqueSlug(body.slug || title);
    const info = db
      .prepare(
        `INSERT INTO tours (
          slug, title, days, nights, short_description, description, category,
          main_image, gallery_images, highlights, destinations, stops, itinerary,
          price_text, additional_info, featured, published
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        title,
        days,
        nights,
        String(body.shortDescription || body.description || '').slice(0, 260),
        String(body.description || body.shortDescription || ''),
        String(body.category || 'Island Round Tours'),
        mainImage,
        JSON.stringify(galleryImages),
        JSON.stringify(parseListField(body.highlights)),
        JSON.stringify(parseListField(body.destinations)),
        JSON.stringify(parseListField(body.stops)),
        JSON.stringify(parseItineraryField(body.itinerary)),
        String(body.priceText || ''),
        String(body.additionalInfo || ''),
        body.featured === 'true' || body.featured === true ? 1 : 0,
        body.published === 'false' || body.published === false ? 0 : 1
      );

    const created = db.prepare('SELECT * FROM tours WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(formatTour(created));
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to create tour.' });
  }
}

export async function updateTour(req, res) {
  try {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM tours WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Tour not found.' });
    }

    const body = req.body || {};
    const title = body.title ? String(body.title).trim() : existing.title;
    const days = body.days !== undefined ? Number(body.days) : existing.days;
    const nights = body.nights !== undefined ? Number(body.nights) : existing.nights;

    let mainImage = body.mainImage ? String(body.mainImage).trim() : existing.main_image;
    if (req.files?.mainImage?.[0]) {
      mainImage = await processImageToWebp(req.files.mainImage[0], 'tours', 1600);
    }

    let galleryImages =
      body.galleryImages !== undefined
        ? parseListField(body.galleryImages)
        : parseJsonArray(existing.gallery_images);

    if (req.files?.galleryImages?.length) {
      for (const file of req.files.galleryImages) {
        galleryImages.push(await processImageToWebp(file, 'tours', 1600));
      }
    }

    const slug = body.slug ? makeUniqueSlug(body.slug, id) : existing.slug;

    db.prepare(
      `UPDATE tours SET
        slug = ?, title = ?, days = ?, nights = ?, short_description = ?, description = ?,
        category = ?, main_image = ?, gallery_images = ?, highlights = ?, destinations = ?,
        stops = ?, itinerary = ?, price_text = ?, additional_info = ?, featured = ?,
        published = ?, updated_at = datetime('now')
      WHERE id = ?`
    ).run(
      slug,
      title,
      days,
      nights,
      body.shortDescription !== undefined ? String(body.shortDescription) : existing.short_description,
      body.description !== undefined ? String(body.description) : existing.description,
      body.category !== undefined ? String(body.category) : existing.category,
      mainImage,
      JSON.stringify(galleryImages),
      body.highlights !== undefined
        ? JSON.stringify(parseListField(body.highlights))
        : existing.highlights,
      body.destinations !== undefined
        ? JSON.stringify(parseListField(body.destinations))
        : existing.destinations,
      body.stops !== undefined ? JSON.stringify(parseListField(body.stops)) : existing.stops,
      body.itinerary !== undefined
        ? JSON.stringify(parseItineraryField(body.itinerary))
        : existing.itinerary,
      body.priceText !== undefined ? String(body.priceText) : existing.price_text,
      body.additionalInfo !== undefined ? String(body.additionalInfo) : existing.additional_info,
      body.featured !== undefined
        ? body.featured === 'true' || body.featured === true
          ? 1
          : 0
        : existing.featured,
      body.published !== undefined
        ? body.published === 'true' || body.published === true || body.published === 1
          ? 1
          : 0
        : existing.published,
      id
    );

    const updated = db.prepare('SELECT * FROM tours WHERE id = ?').get(id);
    res.json(formatTour(updated));
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update tour.' });
  }
}

export function deleteTour(req, res) {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT id FROM tours WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Tour not found.' });
  }
  db.prepare('DELETE FROM tours WHERE id = ?').run(id);
  res.json({ message: 'Tour deleted successfully.' });
}
