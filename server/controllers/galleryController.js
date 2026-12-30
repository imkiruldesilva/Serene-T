import { db } from '../db/database.js';
import { processImageToWebp } from '../middleware/upload.js';

export const GALLERY_CATEGORIES = [
  'Beaches',
  'Wildlife',
  'Mountains',
  'Waterfalls',
  'Culture',
  'Adventure',
  'Hotels and Resorts',
];

function formatGalleryItem(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    imageUrl: row.image_url,
    source: row.source,
    license: row.license,
    photographer: row.photographer,
    createdAt: row.created_at,
  };
}

export function listGalleryImages(req, res) {
  const { category = '' } = req.query;
  const rows =
    category && category !== 'All'
      ? db
          .prepare('SELECT * FROM gallery_images WHERE category = ? ORDER BY id DESC')
          .all(String(category))
      : db.prepare('SELECT * FROM gallery_images ORDER BY id DESC').all();

  res.json(rows.map(formatGalleryItem));
}

export async function uploadGalleryImages(req, res) {
  try {
    const body = req.body || {};
    const category = GALLERY_CATEGORIES.includes(body.category) ? body.category : 'Beaches';
    const baseTitle = String(body.title || '').trim();
    const description = String(body.description || '').trim();
    const source = String(body.source || 'Serene Srilanka Tours').trim();
    const license = String(body.license || 'All Rights Reserved').trim();
    const photographer = String(body.photographer || '').trim();

    const createdItems = [];

    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const file = req.files[i];
        const imageUrl = await processImageToWebp(file, 'gallery', 1800);
        const derivedName =
          baseTitle && req.files.length > 1
            ? `${baseTitle} (${i + 1})`
            : baseTitle || file.originalname.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
        const info = db
          .prepare(
            `INSERT INTO gallery_images (title, description, category, image_url, source, license, photographer)
             VALUES (?, ?, ?, ?, ?, ?, ?)`
          )
          .run(derivedName, description, category, imageUrl, source, license, photographer);
        const row = db.prepare('SELECT * FROM gallery_images WHERE id = ?').get(info.lastInsertRowid);
        createdItems.push(formatGalleryItem(row));
      }
    } else if (body.imageUrl) {
      const info = db
        .prepare(
          `INSERT INTO gallery_images (title, description, category, image_url, source, license, photographer)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        )
        .run(
          baseTitle || 'Sri Lanka Scenery',
          description,
          category,
          String(body.imageUrl).trim(),
          source,
          license,
          photographer
        );
      const row = db.prepare('SELECT * FROM gallery_images WHERE id = ?').get(info.lastInsertRowid);
      createdItems.push(formatGalleryItem(row));
    } else {
      return res.status(400).json({ error: 'Please select at least one image to upload.' });
    }

    res.status(201).json(createdItems);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to upload gallery images.' });
  }
}

export async function updateGalleryImage(req, res) {
  try {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM gallery_images WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Gallery image not found.' });
    }

    const body = req.body || {};
    let imageUrl = body.imageUrl ? String(body.imageUrl).trim() : existing.image_url;
    if (req.file) {
      imageUrl = await processImageToWebp(req.file, 'gallery', 1800);
    }

    const category =
      body.category && GALLERY_CATEGORIES.includes(body.category)
        ? body.category
        : existing.category;

    db.prepare(
      `UPDATE gallery_images SET
        title = ?, description = ?, category = ?, image_url = ?, source = ?, license = ?, photographer = ?
       WHERE id = ?`
    ).run(
      body.title !== undefined ? String(body.title).trim() : existing.title,
      body.description !== undefined ? String(body.description).trim() : existing.description,
      category,
      imageUrl,
      body.source !== undefined ? String(body.source).trim() : existing.source,
      body.license !== undefined ? String(body.license).trim() : existing.license,
      body.photographer !== undefined ? String(body.photographer).trim() : existing.photographer,
      id
    );

    const updated = db.prepare('SELECT * FROM gallery_images WHERE id = ?').get(id);
    res.json(formatGalleryItem(updated));
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update gallery image.' });
  }
}

export function deleteGalleryImage(req, res) {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT id FROM gallery_images WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Gallery image not found.' });
  }
  db.prepare('DELETE FROM gallery_images WHERE id = ?').run(id);
  res.json({ message: 'Gallery image deleted successfully.' });
}
