import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Info, Maximize2, X } from 'lucide-react';
import { apiRequest } from '../utils/api';
import { useSite } from '../context/SiteContext';
import { assetUrl } from '../utils/assets';
import SeoHead from '../components/SeoHead';
import Breadcrumbs from '../components/Breadcrumbs';

const CATEGORIES = [
  'All',
  'Beaches',
  'Wildlife',
  'Mountains',
  'Waterfalls',
  'Culture',
  'Adventure',
  'Hotels and Resorts',
];

export default function Gallery() {
  const { settings } = useSite();
  const [images, setImages] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/gallery')
      .then((data) => Array.isArray(data) && setImages(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return images;
    return images.filter((img) => img.category === activeCategory);
  }, [images, activeCategory]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % filtered.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filtered.length]);

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <div>
      <SeoHead
        title={settings.seo_gallery_title}
        description={settings.seo_gallery_description}
        canonicalPath="/gallery"
        ogImage="/images/mirissa-coconut.webp"
      />

      <section className="page-hero">
        <img
          src={assetUrl('/images/mirissa-coconut.webp')}
          alt="Coconut Tree Hill in Mirissa, Sri Lanka"
          className="page-hero-bg"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Breadcrumbs items={[{ label: 'Gallery' }]} />
          <span className="eyebrow">Authentic Island Visuals</span>
          <h1 className="section-heading">
            Sri Lanka Photography <span className="gold-accent">Gallery</span>
          </h1>
          <p className="section-subtitle">
            Genuine landscapes, wildlife encounters, misty peaks, cascading waterfalls, and coastal sanctuaries across Sri Lanka.
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          {/* Category Filter Tabs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.6rem',
              marginBottom: '2.75rem',
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIdx(null);
                  }}
                  style={{
                    padding: '0.55rem 1.15rem',
                    borderRadius: '999px',
                    border: '1px solid',
                    borderColor: active ? 'var(--gold)' : 'rgba(255,255,255,0.14)',
                    backgroundColor: active ? 'var(--gold)' : 'var(--dark-grey)',
                    color: active ? 'var(--black)' : '#EAEAEA',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--gold)' }}>Loading gallery photographs...</p>
          ) : filtered.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              No photographs in this category yet.
            </p>
          ) : (
            <div className="masonry-gallery">
              {filtered.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setLightboxIdx(idx)}
                  className="masonry-item luxury-card"
                  style={{ cursor: 'zoom-in', position: 'relative', marginBottom: '1.35rem' }}
                >
                  <img
                    src={assetUrl(item.imageUrl)}
                    alt={`${item.title} - ${item.category} in Sri Lanka`}
                    loading="lazy"
                    className="masonry-img"
                    style={{
                      width: '100%',
                      display: 'block',
                      objectFit: 'cover',
                      transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                  <div className="masonry-caption">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="gold-pill" style={{ fontSize: '0.7rem', padding: '0.2rem 0.65rem' }}>
                        {item.category}
                      </span>
                      <Maximize2 size={16} color="#FFC400" />
                    </div>
                    <figcaption style={{ marginTop: '0.5rem' }}>
                      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#FFFFFF' }}>
                        {item.title}
                      </p>
                      {item.description && (
                        <p style={{ fontSize: '0.8rem', color: '#D0D0D0', marginTop: '0.2rem' }}>
                          {item.description}
                        </p>
                      )}
                    </figcaption>
                  </div>
                </motion.figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setLightboxIdx(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2500,
              backgroundColor: 'rgba(5, 5, 5, 0.94)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="lightbox-btn"
              style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}
            >
              <X size={22} />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length);
                  }}
                  aria-label="Previous image"
                  className="lightbox-btn"
                  style={{ position: 'absolute', left: '1.25rem' }}
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((i) => (i + 1) % filtered.length);
                  }}
                  aria-label="Next image"
                  className="lightbox-btn"
                  style={{ position: 'absolute', right: '1.25rem' }}
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{ maxWidth: '1040px', width: '100%', textAlign: 'center' }}
            >
              <img
                src={assetUrl(activePhoto.imageUrl)}
                alt={activePhoto.title}
                style={{
                  maxHeight: '72vh',
                  maxWidth: '100%',
                  margin: '0 auto',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--gold-border)',
                  objectFit: 'contain',
                }}
              />
              <div style={{ marginTop: '1.15rem', color: '#FFFFFF' }}>
                <span className="gold-pill" style={{ marginBottom: '0.45rem' }}>
                  {activePhoto.category}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>
                  {activePhoto.title}
                </h3>
                {activePhoto.description && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                    {activePhoto.description}
                  </p>
                )}
                {(activePhoto.source || activePhoto.license) && (
                  <p
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.75rem',
                      color: '#8D8D8D',
                      marginTop: '0.5rem',
                    }}
                  >
                    <Info size={13} color="#FFC400" />
                    Source: {activePhoto.source}
                    {activePhoto.photographer ? ` • Photo: ${activePhoto.photographer}` : ''}
                    {activePhoto.license ? ` • License: ${activePhoto.license}` : ''}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .masonry-gallery {
          column-count: 3;
          column-gap: 1.35rem;
        }
        .masonry-item {
          break-inside: avoid;
        }
        .masonry-caption {
          position: absolute;
          inset: 0;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          background: linear-gradient(to top, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.35) 55%, transparent 100%);
          opacity: 0;
          transition: opacity 0.35s ease;
        }
        .masonry-item:hover .masonry-caption {
          opacity: 1;
        }
        .masonry-item:hover .masonry-img {
          transform: scale(1.06);
        }
        .lightbox-btn {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1px solid var(--gold-border-strong);
          background: rgba(15, 15, 15, 0.85);
          color: var(--gold);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 5;
        }
        @media (max-width: 1024px) {
          .masonry-gallery {
            column-count: 2;
          }
        }
        @media (max-width: 640px) {
          .masonry-gallery {
            column-count: 1;
          }
          .masonry-caption {
            opacity: 1;
            background: linear-gradient(to top, rgba(8,8,8,0.88) 0%, transparent 65%);
          }
        }
      `}</style>
    </div>
  );
}
