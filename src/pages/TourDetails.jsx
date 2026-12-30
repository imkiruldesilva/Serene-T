import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Route,
} from 'lucide-react';
import { apiRequest } from '../utils/api';
import { assetUrl } from '../utils/assets';
import SeoHead from '../components/SeoHead';
import Breadcrumbs from '../components/Breadcrumbs';

export default function TourDetails() {
  const { slug } = useParams();
  const [tour, setTour] = useState(null);
  const [activePhoto, setActivePhoto] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    apiRequest(`/tours/${slug}`)
      .then((data) => {
        setTour(data);
        setActivePhoto(data.mainImage);
      })
      .catch((err) => setError(err.message || 'Tour not found'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="section container" style={{ paddingTop: '9rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--gold)' }}>Loading tour itinerary...</p>
      </div>
    );
  }

  if (error || !tour) {
    return (
      <div className="section container" style={{ paddingTop: '9rem', textAlign: 'center' }}>
        <h1 className="section-heading">Tour Not Found</h1>
        <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem' }}>
          The requested Sri Lanka tour package could not be found.
        </p>
        <Link to="/tours" className="btn btn-gold">
          Browse All Tours
        </Link>
      </div>
    );
  }

  const allPhotos = Array.from(new Set([tour.mainImage, ...(tour.galleryImages || [])].filter(Boolean)));
  const bookingLink = `/book-now?tour=${encodeURIComponent(
    `${tour.title} – ${tour.days} Days / ${tour.nights} Nights`
  )}`;

  const tourSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: `${tour.title} (${tour.days} Days / ${tour.nights} Nights)`,
    description: tour.description,
    image: `${window.location.origin}${tour.mainImage}`,
    touristType: tour.category,
    provider: {
      '@type': 'TravelAgency',
      name: 'Serene Srilanka Tours',
      telephone: '+94 770 121 900',
    },
    itinerary: {
      '@type': 'ItemList',
      itemListElement: (tour.stops || []).map((stop, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: stop,
      })),
    },
  };

  return (
    <div>
      <SeoHead
        title={`${tour.title} (${tour.days} Days / ${tour.nights} Nights) | Serene Srilanka Tours`}
        description={tour.shortDescription}
        canonicalPath={`/tours/${tour.slug}`}
        ogImage={tour.mainImage}
        schemaData={tourSchema}
      />

      <section className="page-hero" style={{ minHeight: '56vh' }}>
        <img
          src={assetUrl(tour.mainImage)}
          alt={`${tour.title} - Sri Lanka Private Tour`}
          className="page-hero-bg"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Breadcrumbs items={[{ label: 'Tours', to: '/tours' }, { label: tour.title }]} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1rem' }}>
            <span className="gold-pill">{tour.category}</span>
            <span
              className="gold-pill"
              style={{ background: 'var(--gold)', color: 'var(--black)', fontWeight: 700 }}
            >
              <Clock size={14} /> {tour.days} Days / {tour.nights} Nights
            </span>
          </div>
          <h1 className="section-heading">
            {tour.title} <span className="gold-accent">– {tour.days} Days / {tour.nights} Nights</span>
          </h1>
          <p className="section-subtitle">{tour.shortDescription}</p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.65fr) minmax(0, 1fr)',
              gap: '2.5rem',
              alignItems: 'start',
            }}
            className="tour-detail-layout"
          >
            {/* Left Main Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {/* Image Gallery Switcher */}
              {allPhotos.length > 0 && (
                <div>
                  <div
                    style={{
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                      border: '1px solid var(--gold-border)',
                      aspectRatio: '16 / 10',
                    }}
                  >
                    <img
                      src={assetUrl(activePhoto || tour.mainImage)}
                      alt={tour.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  {allPhotos.length > 1 && (
                    <div
                      style={{
                        display: 'flex',
                        gap: '0.75rem',
                        marginTop: '0.85rem',
                        overflowX: 'auto',
                        paddingBottom: '0.35rem',
                      }}
                    >
                      {allPhotos.map((img) => (
                        <button
                          key={img}
                          type="button"
                          onClick={() => setActivePhoto(img)}
                          style={{
                            padding: 0,
                            border: '2px solid',
                            borderColor: activePhoto === img ? 'var(--gold)' : 'transparent',
                            borderRadius: '10px',
                            overflow: 'hidden',
                            width: '92px',
                            height: '62px',
                            flexShrink: 0,
                            cursor: 'pointer',
                            background: 'transparent',
                          }}
                        >
                          <img
                            src={assetUrl(img)}
                            alt="Tour thumbnail"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Overview */}
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '0.9rem' }}>
                  Journey Overview
                </h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.85, fontSize: '1rem' }}>
                  {tour.description}
                </p>
              </div>

              {/* Ordered Tour Stops */}
              {tour.stops?.length > 0 && (
                <div
                  style={{
                    background: 'var(--dark-grey)',
                    border: '1px solid var(--gold-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.75rem',
                  }}
                >
                  <h2
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.5rem',
                      marginBottom: '1.15rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                    }}
                  >
                    <Route size={22} color="#FFC400" /> Tour Route &amp; Stops
                  </h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    {tour.stops.map((stop, idx) => (
                      <div
                        key={`${stop}-${idx}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.55rem',
                          padding: '0.55rem 1rem',
                          borderRadius: '999px',
                          background: '#0F0F0F',
                          border: '1px solid rgba(255, 196, 0, 0.25)',
                          fontSize: '0.88rem',
                        }}
                      >
                        <span
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '50%',
                            background: 'var(--gold)',
                            color: 'var(--black)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {idx + 1}
                        </span>
                        <span>{stop}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              {tour.highlights?.length > 0 && (
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '1rem' }}>
                    Tour Highlights
                  </h2>
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    {tour.highlights.map((h) => (
                      <div
                        key={h}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.75rem',
                          padding: '0.9rem 1.15rem',
                          borderRadius: 'var(--radius-md)',
                          background: 'var(--dark-grey)',
                          border: '1px solid rgba(255,255,255,0.06)',
                        }}
                      >
                        <Check size={18} color="#FFC400" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span style={{ color: '#EAEAEA', fontSize: '0.94rem' }}>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Day-by-Day Itinerary */}
              {tour.itinerary?.length > 0 && (
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '1.25rem' }}>
                    Detailed Day-by-Day Itinerary
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {tour.itinerary.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: 'var(--dark-grey)',
                          border: '1px solid rgba(255, 196, 0, 0.2)',
                          borderRadius: 'var(--radius-md)',
                          padding: '1.35rem 1.5rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                          <span
                            style={{
                              padding: '0.25rem 0.75rem',
                              borderRadius: '999px',
                              background: 'var(--gold)',
                              color: 'var(--black)',
                              fontWeight: 700,
                              fontSize: '0.78rem',
                            }}
                          >
                            Day {item.day || idx + 1}
                          </span>
                          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                            {item.title}
                          </h3>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.7 }}>
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Information */}
              {tour.additionalInfo && (
                <div
                  style={{
                    background: 'rgba(255, 196, 0, 0.06)',
                    border: '1px solid var(--gold-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                    display: 'flex',
                    gap: '0.9rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <Info size={20} color="#FFC400" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', marginBottom: '0.35rem' }}>
                      Additional Tour Information
                    </h3>
                    <p style={{ color: '#DDDDDD', fontSize: '0.9rem', lineHeight: 1.7 }}>
                      {tour.additionalInfo}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Booking Sidebar */}
            <aside
              style={{
                position: 'sticky',
                top: 'calc(var(--nav-height) + 1.5rem)',
                background: 'linear-gradient(155deg, #161616 0%, #0B0B0B 100%)',
                border: '1px solid var(--gold-border-strong)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <span className="eyebrow">Private Customisable Tour</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', marginBottom: '0.6rem' }}>
                {tour.title}
              </h2>
              <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1rem' }}>
                {tour.priceText || 'Custom Quote Upon Inquiry'}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.7rem',
                  padding: '1rem 0',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  marginBottom: '1.5rem',
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Duration</span>
                  <strong style={{ color: '#FFFFFF' }}>{tour.days} Days / {tour.nights} Nights</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Style</span>
                  <strong style={{ color: '#FFFFFF' }}>100% Private Tour</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Pickup</span>
                  <strong style={{ color: '#FFFFFF' }}>Airport / Moragalla / Hotel</strong>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', marginBottom: '0.5rem' }}>
                  Destinations Covered:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {(tour.destinations || []).map((d) => (
                    <span
                      key={d}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '0.76rem',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#E0E0E0',
                      }}
                    >
                      <MapPin size={11} color="#FFC400" /> {d}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <Link to={bookingLink} className="btn btn-gold" style={{ width: '100%' }}>
                  <CalendarCheck size={17} /> Book This Tour
                </Link>
                <a
                  href={`https://wa.me/94770121900?text=${encodeURIComponent(
                    `Hello Serene Srilanka Tours, I am interested in "${tour.title}" (${tour.days} Days / ${tour.nights} Nights). Could you please share availability and details?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-gold"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={17} /> Ask via WhatsApp
                </a>
              </div>

              <p style={{ fontSize: '0.76rem', color: 'var(--text-subtle)', marginTop: '1rem', textAlign: 'center' }}>
                Flexible dates &bull; Customisable stops &amp; hotel star tiers
              </p>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .tour-detail-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
