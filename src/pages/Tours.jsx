import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { assetUrl } from '../utils/assets';
import SeoHead from '../components/SeoHead';
import Breadcrumbs from '../components/Breadcrumbs';
import TourCard from '../components/TourCard';

export default function Tours() {
  const { settings, tours } = useSite();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [durationFilter, setDurationFilter] = useState('All');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  const categories = useMemo(() => {
    const unique = new Set(tours.map((t) => t.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [tours]);

  const filteredTours = useMemo(() => {
    return tours.filter((tour) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        tour.shortDescription.toLowerCase().includes(q) ||
        (tour.destinations || []).some((d) => d.toLowerCase().includes(q)) ||
        (tour.stops || []).some((s) => s.toLowerCase().includes(q));

      const matchesCategory = category === 'All' || tour.category === category;

      let matchesDuration = true;
      if (durationFilter === 'short') matchesDuration = tour.days <= 4;
      if (durationFilter === 'medium') matchesDuration = tour.days >= 5 && tour.days <= 7;
      if (durationFilter === 'long') matchesDuration = tour.days >= 8;

      return matchesSearch && matchesCategory && matchesDuration;
    });
  }, [tours, searchQuery, category, durationFilter]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div>
      <SeoHead
        title={settings.seo_tours_title}
        description={settings.seo_tours_description}
        keywords="Sri Lanka Tour Packages, Sri Lanka Round Tours, Sri Lanka Private Tours, Sri Lanka Excursions, Sri Lanka Holiday Packages"
        canonicalPath="/tours"
        ogImage="/images/sigiriya.webp"
      />

      <section className="page-hero">
        <img
          src={assetUrl('/images/sigiriya.webp')}
          alt="Sigiriya Rock Fortress Sri Lanka Tour Packages"
          className="page-hero-bg"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Breadcrumbs items={[{ label: 'Tours' }]} />
          <span className="eyebrow">Curated Sri Lanka Packages</span>
          <h1 className="section-heading">
            Sri Lanka <span className="gold-accent">Tour Packages</span>
          </h1>
          <p className="section-subtitle">
            Private chauffeur-driven round tours, wildlife safaris, honeymoon retreats, and coastal excursions tailored around your dream holiday.
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          {/* Search & Filters */}
          <div
            style={{
              background: 'var(--dark-grey)',
              border: '1px solid var(--gold-border)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.5rem',
              marginBottom: '2.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem',
              }}
            >
              <div style={{ position: 'relative' }}>
                <Search
                  size={18}
                  color="#FFC400"
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  className="form-control"
                  style={{ paddingLeft: '2.75rem' }}
                  placeholder="Search destination, tour title, or stop (e.g., Sigiriya, Ella)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search tours"
                />
              </div>

              <div style={{ position: 'relative' }}>
                <SlidersHorizontal
                  size={17}
                  color="#FFC400"
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <select
                  className="form-control"
                  style={{ paddingLeft: '2.75rem' }}
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value)}
                  aria-label="Filter by tour duration"
                >
                  <option value="All">All Durations</option>
                  <option value="short">Short Escapes (1 – 4 Days)</option>
                  <option value="medium">Classic Circuits (5 – 7 Days)</option>
                  <option value="long">Grand Island Tours (8+ Days)</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
              {categories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    style={{
                      padding: '0.5rem 1.05rem',
                      borderRadius: '999px',
                      border: '1px solid',
                      borderColor: active ? 'var(--gold)' : 'rgba(255,255,255,0.14)',
                      backgroundColor: active ? 'var(--gold)' : 'rgba(255,255,255,0.04)',
                      color: active ? 'var(--black)' : '#E5E5E5',
                      fontSize: '0.83rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}

              {(searchQuery || category !== 'All' || durationFilter !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleCategoryChange('All');
                    setDurationFilter('All');
                  }}
                  style={{
                    marginLeft: 'auto',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--gold)',
                    fontSize: '0.83rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    cursor: 'pointer',
                  }}
                >
                  <X size={15} /> Reset Filters
                </button>
              )}
            </div>
          </div>

          {filteredTours.length > 0 ? (
            <div className="grid-3">
              {filteredTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '4rem 1.5rem',
                border: '1px dashed var(--gold-border)',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                No matching tours found
              </p>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Looking for something custom? Our Moragalla travel team designs 100% bespoke Sri Lanka itineraries.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All');
                  setDurationFilter('All');
                }}
                className="btn btn-outline-gold btn-sm"
              >
                Show All Tours
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
