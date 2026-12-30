import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { assetUrl } from '../utils/assets';

export default function DestinationCard({ destination }) {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className="luxury-card dest-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        minHeight: '380px',
      }}
    >
      <img
        src={assetUrl(destination.mainImage)}
        alt={`${destination.name}, ${destination.location} - Sri Lanka`}
        loading="lazy"
        className="dest-card-img"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(8,8,8,0.96) 0%, rgba(8,8,8,0.55) 48%, rgba(8,8,8,0.18) 100%)',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            className="gold-pill"
            style={{ background: 'rgba(8,8,8,0.75)', backdropFilter: 'blur(6px)' }}
          >
            {destination.region}
          </span>
          <span
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255, 196, 0, 0.16)',
              border: '1px solid var(--gold-border)',
              color: 'var(--gold)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowUpRight size={17} />
          </span>
        </div>

        <div>
          <p
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.78rem',
              color: 'var(--gold)',
              fontWeight: 600,
              marginBottom: '0.35rem',
            }}
          >
            <MapPin size={13} />
            {destination.location}
          </p>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.55rem',
              color: '#FFFFFF',
              marginBottom: '0.45rem',
            }}
          >
            {destination.name}
          </h3>
          <p
            style={{
              color: '#D5D5D5',
              fontSize: '0.86rem',
              lineHeight: 1.55,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {destination.shortDescription}
          </p>
        </div>
      </div>

      <style>{`
        .dest-card:hover .dest-card-img {
          transform: scale(1.08);
        }
      `}</style>
    </Link>
  );
}
