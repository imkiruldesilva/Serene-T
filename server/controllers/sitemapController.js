import { db } from '../db/database.js';
import { env } from '../config/env.js';

export function serveSitemap(req, res) {
  const baseUrl = `${req.protocol}://${req.get('host')}` || env.siteUrl;
  const staticPages = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about-us', priority: '0.8', changefreq: 'monthly' },
    { path: '/tours', priority: '0.9', changefreq: 'weekly' },
    { path: '/destinations', priority: '0.9', changefreq: 'weekly' },
    { path: '/gallery', priority: '0.8', changefreq: 'weekly' },
    { path: '/book-now', priority: '0.9', changefreq: 'monthly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  ];

  const tours = db.prepare('SELECT slug, updated_at FROM tours WHERE published = 1').all();
  const destinations = db.prepare('SELECT slug, updated_at FROM destinations').all();

  const urls = [
    ...staticPages.map(
      (p) => `  <url>
    <loc>${baseUrl}${p.path}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    ),
    ...tours.map(
      (t) => `  <url>
    <loc>${baseUrl}/tours/${t.slug}</loc>
    <lastmod>${t.updated_at.slice(0, 10)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`
    ),
    ...destinations.map(
      (d) => `  <url>
    <loc>${baseUrl}/destinations/${d.slug}</loc>
    <lastmod>${d.updated_at.slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  res.header('Content-Type', 'application/xml');
  res.send(xml);
}
