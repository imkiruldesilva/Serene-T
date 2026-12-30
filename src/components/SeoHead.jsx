import { useEffect } from 'react';
import { assetUrl, isStandaloneMode } from '../utils/assets';

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({
  title,
  description,
  keywords,
  canonicalPath = '/',
  ogImage = '/images/moragalla-hero.webp',
  type = 'website',
  schemaData = null,
  noIndex = false,
}) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) upsertMeta('name', 'description', description);
    if (keywords) upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    if (isStandaloneMode()) {
      return;
    }

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`;
    const resolvedOg = assetUrl(ogImage);
    const fullImage = resolvedOg.startsWith('http') ? resolvedOg : `${origin}${resolvedOg}`;

    // Canonical link
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Open Graph & Twitter
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', fullImage);
    upsertMeta('property', 'og:site_name', 'Serene Srilanka Tours');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', fullImage);

    // Schema.org JSON-LD
    const existingScripts = document.head.querySelectorAll('script[data-serene-ld="true"]');
    existingScripts.forEach((s) => s.remove());

    if (schemaData) {
      const schemas = Array.isArray(schemaData) ? schemaData : [schemaData];
      schemas.forEach((schema) => {
        if (!schema) return;
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-serene-ld', 'true');
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }
  }, [title, description, keywords, canonicalPath, ogImage, type, schemaData, noIndex]);

  return null;
}
