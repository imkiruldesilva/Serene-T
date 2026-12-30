import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Clock, MapPin } from 'lucide-react';
import { assetUrl } from '../utils/assets';

export default function TourCard({ tour }) {
  return (
    <article
      className="luxury-card"
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <Link
        to={`/tours/${tour.slug}`}
        style={{ position: 'relative', display: 'block', aspectRatio: '16 / 10', overflow: 'hidden' }}
      >
        <img
          src={assetUrl(tour.mainImage)}
          alt={`${tour.title} - Sri Lanka Tour Package`}
          loading="lazy"
          className="tour-card-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(8,8,8,0.85) 0%, transparent 55%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            right: '1rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span className="gold-pill" style={{ background: 'rgba(8,8,8,0.78)', backdropFilter: 'blur(6px)' }}>
            {tour.category}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              background: 'var(--gold)',
              color: 'var(--black)',
              fontSize: '0.78rem',
              fontWeight: 700,
            }}
          >
            <Clock size={13} />
            {tour.days} Days / {tour.nights} Nights
          </span>
        </div>
      </Link>

      <div
        style={{
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: '0.85rem',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.38rem',
            fontWeight: 600,
            color: '#FFFFFF',
            lineHeight: 1.25,
          }}
        >
          <Link to={`/tours/${tour.slug}`}>{tour.title}</Link>
        </h3>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
          {tour.shortDescription}
        </p>

        {/* Main Destinations */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
          {(tour.destinations || []).slice(0, 5).map((dest) => (
            <span
              key={dest}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.75rem',
                padding: '0.25rem 0.65rem',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#D8D8D8',
              }}
            >
              <MapPin size={11} color="#FFC400" />
              {dest}
            </span>
          ))}
          {(tour.destinations || []).length > 5 && (
            <span style={{ fontSize: '0.75rem', color: 'var(--gold)', padding: '0.25rem 0.4rem' }}>
              +{tour.destinations.length - 5} more
            </span>
          )}
        </div>

        {tour.priceText && (
          <p style={{ fontSize: '0.85rem', color: 'var(--gold)', fontWeight: 600 }}>
            {tour.priceText}
          </p>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.75rem',
            paddingTop: '0.85rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Link to={`/tours/${tour.slug}`} className="btn btn-dark btn-sm">
            View Details <ArrowRight size={14} />
          </Link>
          <Link
            to={`/book-now?tour=${encodeURIComponent(`${tour.title} – ${tour.days} Days / ${tour.nights} Nights`)}`}
            className="btn btn-gold btn-sm"
          >
            <CalendarCheck size={14} /> Book Now
          </Link>
        </div>
      </div>

      <style>{`
        .luxury-card:hover .tour-card-img {
          transform: scale(1.07);
        }
      `}</style>
    </article>
  );
}
