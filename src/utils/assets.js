export function isStandaloneMode() {
  return (
    typeof window !== 'undefined' &&
    (window.location.protocol === 'file:' || Boolean(window.__SERENE_STANDALONE_MODE__))
  );
}

export function assetUrl(src) {
  if (!src) return '';
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:') ||
    src.startsWith('blob:') ||
    src.startsWith('./')
  ) {
    return src;
  }

  if (isStandaloneMode()) {
    if (src.startsWith('/uploads/')) {
      return `http://localhost:5000${src}`;
    }
    const clean = src.startsWith('/') ? src.slice(1) : src;
    const base =
      window.__SERENE_ASSET_BASE__ ||
      (/\/dist(\/index\.html)?$/i.test(window.location.pathname) ? './' : './public/');
    return `${base}${clean}`;
  }

  return src;
}
