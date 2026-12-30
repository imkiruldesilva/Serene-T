import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, PenLine, Quote, Star } from 'lucide-react';
import { apiRequest } from '../utils/api';
import { assetUrl } from '../utils/assets';
import ReviewModal from './ReviewModal';

function getInitials(name) {
  return String(name || 'Guest')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || '')
    .join('');
}

export default function ReviewsCarousel() {
  const [reviews, setReviews] = useState([]);
  const [index, setIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    apiRequest('/reviews')
      .then((data) => {
        if (Array.isArray(data)) setReviews(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (reviews.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const current = reviews[index];

  const handlePrev = () => {
    if (!reviews.length) return;
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    if (!reviews.length) return;
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className="section section-elevated">
      <div className="container">
        <div className="section-header-center">
          <span className="eyebrow">Guest Stories</span>
          <h2 className="section-heading">
            Cherished Memories Across <span className="gold-accent">Sri Lanka</span>
          </h2>
          <p className="section-subtitle">
            Verified stories from international travellers who explored the island with Serene Srilanka Tours.
          </p>
        </div>

        {reviews.length > 0 && current ? (
          <div style={{ maxWidth: '880px', margin: '0 auto', position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: 'linear-gradient(145deg, #111111 0%, #0A0A0A 100%)',
                  border: '1px solid var(--gold-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'clamp(1.75rem, 4vw, 3rem)',
                  boxShadow: 'var(--shadow-card)',
                  position: 'relative',
                }}
              >
                <Quote
                  size={44}
                  color="rgba(255, 196, 0, 0.18)"
                  style={{ position: 'absolute', top: '1.5rem', right: '1.75rem' }}
                />

                <div style={{ display: 'flex', gap: '0.3rem', marginBottom: '1.2rem' }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={i < current.rating ? '#FFC400' : 'transparent'}
                      color={i < current.rating ? '#FFC400' : '#444444'}
                    />
                  ))}
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.12rem, 2.2vw, 1.45rem)',
                    lineHeight: 1.6,
                    color: '#F6F4EF',
                    marginBottom: '2rem',
                  }}
                >
                  “{current.description}”
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                    {current.profileImage ? (
                      <img
                        src={assetUrl(current.profileImage)}
                        alt={current.customerName}
                        style={{
                          width: '54px',
                          height: '54px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '2px solid var(--gold)',
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '54px',
                          height: '54px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)',
                          color: 'var(--black)',
                          fontWeight: 700,
                          fontSize: '1.05rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {getInitials(current.customerName)}
                      </div>
                    )}
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '1rem', color: '#FFFFFF' }}>
                        {current.customerName}
                      </p>
                      <p style={{ fontSize: '0.82rem', color: 'var(--gold)' }}>
                        {current.country} &bull; {new Date(current.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>

                  {/* Carousel controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous review"
                      className="carousel-arrow-btn"
                    >
                      <ChevronLeft size={19} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next review"
                      className="carousel-arrow-btn"
                    >
                      <ChevronRight size={19} />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
              {reviews.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View review ${idx + 1}`}
                  style={{
                    width: idx === index ? '28px' : '9px',
                    height: '9px',
                    borderRadius: '99px',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: idx === index ? 'var(--gold)' : 'rgba(255,255,255,0.2)',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            Be the first guest to share a Sri Lankan memory with us.
          </p>
        )}

        <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
          <button type="button" onClick={() => setModalOpen(true)} className="btn btn-outline-gold">
            <PenLine size={16} /> Share Your Review
          </button>
        </div>
      </div>

      <ReviewModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      <style>{`
        .carousel-arrow-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(255, 196, 0, 0.3);
          background: rgba(255, 255, 255, 0.04);
          color: var(--gold);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        .carousel-arrow-btn:hover {
          background: var(--gold);
          color: var(--black);
        }
      `}</style>
    </section>
  );
}
