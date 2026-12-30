import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { assetUrl } from '../utils/assets';
import SeoHead from '../components/SeoHead';
import Breadcrumbs from '../components/Breadcrumbs';
import DestinationCard from '../components/DestinationCard';

export default function Destinations() {
  const { settings, destinations } = useSite();
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All');

  const regions = useMemo(() => {
    const set = new Set(destinations.map((d) => d.region).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [destinations]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return destinations.filter((d) => {
      const matchesQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q);
      const matchesRegion = region === 'All' || d.region === region;
      return matchesQ && matchesRegion;
    });
  }, [destinations, search, region]);

  return (
    <div>
      <SeoHead
        title={settings.seo_destinations_title}
        description={settings.seo_destinations_description}
        canonicalPath="/destinations"
        ogImage="/images/ella.webp"
      />

      <section className="page-hero">
        <img
          src={assetUrl('/images/ella.webp')}
          alt="Nine Arch Bridge Ella highland destination in Sri Lanka"
          className="page-hero-bg"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Breadcrumbs items={[{ label: 'Destinations' }]} />
          <span className="eyebrow">Island Discovery Guide</span>
          <h1 className="section-heading">
            Sri Lanka <span className="gold-accent">Destinations</span>
          </h1>
          <p className="section-subtitle">
            Discover misty tea-country highlands, ancient UNESCO citadels, leopard reserves, and golden beaches from Moragalla to Mirissa.
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '2.5rem',
            }}
          >
            <div style={{ position: 'relative', minWidth: '270px', flex: '1 1 300px', maxWidth: '420px' }}>
              <Search
                size={18}
                color="#FFC400"
                style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: '2.75rem' }}
                placeholder="Search Sigiriya, Moragalla, Ella, Yala..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search destinations"
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              {regions.map((r) => {
                const active = region === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '999px',
                      border: '1px solid',
                      borderColor: active ? 'var(--gold)' : 'rgba(255,255,255,0.14)',
                      backgroundColor: active ? 'var(--gold)' : 'rgba(255,255,255,0.04)',
                      color: active ? 'var(--black)' : '#EAEAEA',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
              gap: '1.65rem',
            }}
          >
            {filtered.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
