import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Compass, MapPin, Navigation } from 'lucide-react';
import { apiRequest } from '../utils/api';
import { useSite } from '../context/SiteContext';
import { assetUrl } from '../utils/assets';
import SeoHead from '../components/SeoHead';
import Breadcrumbs from '../components/Breadcrumbs';
import TourCard from '../components/TourCard';

export default function DestinationDetails() {
  const { slug } = useParams();
  const { tours } = useSite();
  const [dest, setDest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiRequest(`/destinations/${slug}`)
      .then((data) => setDest(data))
      .catch(() => setDest(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="section container" style={{ paddingTop: '9rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--gold)' }}>Loading destination guide...</p>
      </div>
    );
  }

  if (!dest) {
    return (
      <div className="section container" style={{ paddingTop: '9rem', textAlign: 'center' }}>
        <h1 className="section-heading">Destination Not Found</h1>
        <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem' }}>
          Explore our curated Sri Lanka destination guide.
        </p>
        <Link to="/destinations" className="btn btn-gold">
          View All Destinations
        </Link>
      </div>
    );
  }

  const relatedTours = tours.filter((t) =>
    (t.destinations || []).some((d) =>
      d.toLowerCase().includes(dest.name.toLowerCase().split(' ')[0])
    )
  );

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: dest.name,
    description: dest.description,
    image: `${window.location.origin}${dest.mainImage}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: dest.location,
      addressCountry: 'LK',
    },
  };

  return (
    <div>
      <SeoHead
        title={`${dest.name}, Sri Lanka Travel Guide & Tours | Serene Srilanka Tours`}
        description={dest.shortDescription}
        canonicalPath={`/destinations/${dest.slug}`}
        ogImage={dest.mainImage}
        schemaData={schemaData}
      />

      <section className="page-hero" style={{ minHeight: '54vh' }}>
        <img
          src={assetUrl(dest.mainImage)}
          alt={`${dest.name} in ${dest.location}`}
          className="page-hero-bg"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Breadcrumbs items={[{ label: 'Destinations', to: '/destinations' }, { label: dest.name }]} />
          <span className="gold-pill" style={{ marginBottom: '0.85rem' }}>
            <MapPin size={14} /> {dest.location} &bull; {dest.region}
          </span>
          <h1 className="section-heading">{dest.name}</h1>
          <p className="section-subtitle">{dest.shortDescription}</p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', marginBottom: '0.85rem' }}>
                  Discover {dest.name}
                </h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.85 }}>{dest.description}</p>
              </div>

              {dest.attractions?.length > 0 && (
                <div
                  style={{
                    background: 'var(--dark-grey)',
                    border: '1px solid var(--gold-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.75rem',
                  }}
                >
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <Compass size={20} color="#FFC400" /> Key Tourist Attractions
                  </h3>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.65rem' }}>
                    {dest.attractions.map((a) => (
                      <li key={a} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#E8E8E8' }}>
                        <CheckCircle2 size={16} color="#FFC400" /> {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {dest.activities?.length > 0 && (
                <div
                  style={{
                    background: 'var(--dark-grey)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.75rem',
                  }}
                >
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '1rem' }}>
                    Signature Experiences &amp; Activities
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {dest.activities.map((act) => (
                      <span key={act} className="gold-pill">
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  border: '1px solid var(--gold-border)',
                  aspectRatio: '16 / 10',
                }}
              >
                <img
                  src={assetUrl(dest.mainImage)}
                  alt={dest.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {dest.additionalImages?.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  {dest.additionalImages.map((img) => (
                    <img
                      key={img}
                      src={assetUrl(img)}
                      alt={`${dest.name} scenery`}
                      loading="lazy"
                      style={{
                        borderRadius: 'var(--radius-md)',
                        height: '165px',
                        width: '100%',
                        objectFit: 'cover',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                    />
                  ))}
                </div>
              )}

              <div
                style={{
                  background: 'var(--dark-grey)',
                  border: '1px solid var(--gold-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.1rem',
                }}
              >
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <Calendar size={20} color="#FFC400" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Best Time to Visit</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {dest.bestTimeToVisit || 'Year-round'}
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <Navigation size={20} color="#FFC400" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Travel Information</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {dest.travelInfo || 'Accessible via private chauffeur tour with Serene Srilanka Tours.'}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/book-now?tour=${encodeURIComponent(`Custom Tour Including ${dest.name}`)}`}
                  className="btn btn-gold"
                  style={{ width: '100%', marginTop: '0.35rem' }}
                >
                  Include {dest.name} in My Tour
                </Link>
              </div>
            </div>
          </div>

          {relatedTours.length > 0 && (
            <div style={{ marginTop: '4.5rem' }}>
              <h2 className="section-heading" style={{ fontSize: '2rem', marginBottom: '1.75rem' }}>
                Tours Featuring <span className="gold-accent">{dest.name}</span>
              </h2>
              <div className="grid-3">
                {relatedTours.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
