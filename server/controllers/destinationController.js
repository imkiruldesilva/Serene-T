import { db, parseJsonArray, slugify } from '../db/database.js';
import { processImageToWebp } from '../middleware/upload.js';

function formatDestination(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    location: row.location,
    region: row.region,
    mainImage: row.main_image,
    additionalImages: parseJsonArray(row.additional_images),
    shortDescription: row.short_description,
    description: row.description,
    attractions: parseJsonArray(row.attractions),
    activities: parseJsonArray(row.activities),
    bestTimeToVisit: row.best_time_to_visit,
    travelInfo: row.travel_info,
    featured: Boolean(row.featured),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function parseList(val) {
  if (Array.isArray(val)) return val;
  if (!val) return [];
  if (typeof val === 'string') {
    const t = val.trim();
    if (t.startsWith('[')) return parseJsonArray(t);
    return t
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function makeUniqueSlug(base, excludeId = null) {
  let candidate = slugify(base) || `destination-${Date.now()}`;
  let suffix = 1;
  while (true) {
    const existing = excludeId
      ? db.prepare('SELECT id FROM destinations WHERE slug = ? AND id != ?').get(candidate, excludeId)
      : db.prepare('SELECT id FROM destinations WHERE slug = ?').get(candidate);
    if (!existing) return candidate;
    suffix += 1;
    candidate = `${slugify(base)}-${suffix}`;
  }
}

export function listDestinations(req, res) {
  const { search = '', region = '' } = req.query;
  const rows = db.prepare('SELECT * FROM destinations ORDER BY featured DESC, id ASC').all();
  let items = rows.map(formatDestination);

  if (search) {
    const q = String(search).toLowerCase();
    items = items.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q)
    );
  }
  if (region && region !== 'All') {
    items = items.filter((d) => d.region.toLowerCase() === String(region).toLowerCase());
  }

  res.json(items);
}

export function getDestinationBySlug(req, res) {
  const row = db.prepare('SELECT * FROM destinations WHERE slug = ?').get(req.params.slug);
  if (!row) {
    return res.status(404).json({ error: 'Destination not found.' });
  }
  res.json(formatDestination(row));
}

export async function createDestination(req, res) {
  try {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const location = String(body.location || '').trim();
    if (!name || !location) {
      return res.status(400).json({ error: 'Destination name and location are required.' });
    }

    let mainImage = String(body.mainImage || '').trim();
    if (req.files?.mainImage?.[0]) {
      mainImage = await processImageToWebp(req.files.mainImage[0], 'destinations', 1600);
    }
    if (!mainImage) {
      mainImage = '/images/moragalla.webp';
    }

    const additionalImages = parseList(body.additionalImages);
    if (req.files?.additionalImages?.length) {
      for (const file of req.files.additionalImages) {
        additionalImages.push(await processImageToWebp(file, 'destinations', 1600));
      }
    }

    const slug = makeUniqueSlug(body.slug || name);
    const info = db
      .prepare(
        `INSERT INTO destinations (
          slug, name, location, region, main_image, additional_images, short_description,
          description, attractions, activities, best_time_to_visit, travel_info, featured
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        name,
        location,
        String(body.region || 'Sri Lanka'),
        mainImage,
        JSON.stringify(additionalImages),
        String(body.shortDescription || body.description || '').slice(0, 260),
        String(body.description || body.shortDescription || ''),
        JSON.stringify(parseList(body.attractions)),
        JSON.stringify(parseList(body.activities)),
        String(body.bestTimeToVisit || 'Year-round'),
        String(body.travelInfo || ''),
        body.featured === 'false' || body.featured === false ? 0 : 1
      );

    const created = db.prepare('SELECT * FROM destinations WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(formatDestination(created));
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to create destination.' });
  }
}

export async function updateDestination(req, res) {
  try {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM destinations WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Destination not found.' });
    }

    const body = req.body || {};
    let mainImage = body.mainImage ? String(body.mainImage).trim() : existing.main_image;
    if (req.files?.mainImage?.[0]) {
      mainImage = await processImageToWebp(req.files.mainImage[0], 'destinations', 1600);
    }

    const additionalImages =
      body.additionalImages !== undefined
        ? parseList(body.additionalImages)
        : parseJsonArray(existing.additional_images);
    if (req.files?.additionalImages?.length) {
      for (const file of req.files.additionalImages) {
        additionalImages.push(await processImageToWebp(file, 'destinations', 1600));
      }
    }

    const slug = body.slug ? makeUniqueSlug(body.slug, id) : existing.slug;

    db.prepare(
      `UPDATE destinations SET
        slug = ?, name = ?, location = ?, region = ?, main_image = ?, additional_images = ?,
        short_description = ?, description = ?, attractions = ?, activities = ?,
        best_time_to_visit = ?, travel_info = ?, featured = ?, updated_at = datetime('now')
      WHERE id = ?`
    ).run(
      slug,
      body.name ? String(body.name).trim() : existing.name,
      body.location ? String(body.location).trim() : existing.location,
      body.region !== undefined ? String(body.region) : existing.region,
      mainImage,
      JSON.stringify(additionalImages),
      body.shortDescription !== undefined
        ? String(body.shortDescription)
        : existing.short_description,
      body.description !== undefined ? String(body.description) : existing.description,
      body.attractions !== undefined
        ? JSON.stringify(parseList(body.attractions))
        : existing.attractions,
      body.activities !== undefined
        ? JSON.stringify(parseList(body.activities))
        : existing.activities,
      body.bestTimeToVisit !== undefined
        ? String(body.bestTimeToVisit)
        : existing.best_time_to_visit,
      body.travelInfo !== undefined ? String(body.travelInfo) : existing.travel_info,
      body.featured !== undefined
        ? body.featured === 'true' || body.featured === true || body.featured === 1
          ? 1
          : 0
        : existing.featured,
      id
    );

    const updated = db.prepare('SELECT * FROM destinations WHERE id = ?').get(id);
    res.json(formatDestination(updated));
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update destination.' });
  }
}

export function deleteDestination(req, res) {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT id FROM destinations WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Destination not found.' });
  }
  db.prepare('DELETE FROM destinations WHERE id = ?').run(id);
  res.json({ message: 'Destination deleted successfully.' });
}
