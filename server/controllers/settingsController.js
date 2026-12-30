import { db } from '../db/database.js';
import { processImageToWebp } from '../middleware/upload.js';

export function getSettingsMap() {
  const rows = db.prepare('SELECT key, value FROM site_settings').all();
  const map = {};
  for (const row of rows) {
    map[row.key] = row.value;
  }
  return map;
}

export function getPublicSettings(req, res) {
  res.json(getSettingsMap());
}

export async function updateSettings(req, res) {
  const body = req.body || {};
  const allowedKeys = [
    'company_name',
    'tagline',
    'location',
    'whatsapp_number',
    'phone_display',
    'email',
    'address',
    'company_description',
    'hero_heading',
    'hero_subheading',
    'welcome_heading',
    'welcome_text',
    'cta_heading',
    'facebook_url',
    'instagram_url',
    'youtube_url',
    'tiktok_url',
    'tripadvisor_url',
    'seo_home_title',
    'seo_home_description',
    'seo_tours_title',
    'seo_tours_description',
    'seo_destinations_title',
    'seo_destinations_description',
    'seo_about_title',
    'seo_about_description',
    'seo_gallery_title',
    'seo_gallery_description',
    'seo_contact_title',
    'seo_contact_description',
    'seo_booking_title',
    'seo_booking_description',
    'logo_url',
    'hero_image_url',
    'about_image_url',
    'google_analytics_id',
  ];

  const upsert = db.prepare(
    "INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
  );

  for (const key of allowedKeys) {
    if (Object.prototype.hasOwnProperty.call(body, key) && body[key] !== undefined) {
      upsert.run(key, String(body[key]));
    }
  }

  if (req.files?.logo?.[0]) {
    const logoPath = await processImageToWebp(req.files.logo[0], 'brand', 600);
    upsert.run('logo_url', logoPath);
  }
  if (req.files?.heroImage?.[0]) {
    const heroPath = await processImageToWebp(req.files.heroImage[0], 'brand', 2000);
    upsert.run('hero_image_url', heroPath);
  }
  if (req.files?.aboutImage?.[0]) {
    const aboutPath = await processImageToWebp(req.files.aboutImage[0], 'brand', 1600);
    upsert.run('about_image_url', aboutPath);
  }

  res.json({
    message: 'Website settings updated successfully.',
    settings: getSettingsMap(),
  });
}
