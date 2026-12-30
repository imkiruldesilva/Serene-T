import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Eye, Heart, MapPin, Shield, Sparkles, Target } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { assetUrl } from '../utils/assets';
import SeoHead from '../components/SeoHead';
import Breadcrumbs from '../components/Breadcrumbs';

const PILLARS = [
  {
    icon: Compass,
    title: 'Born in Moragalla',
    text: 'Anchored along Sri Lanka’s tranquil southwest coast between Beruwala and Bentota, we welcome guests as lifelong neighbours.',
  },
  {
    icon: Shield,
    title: 'Licensed Private Chauffeurs',
    text: 'Every driver-guide is vetted, English-speaking, deeply knowledgeable in Sri Lankan history, and trained in attentive hospitality.',
  },
  {
    icon: Heart,
    title: 'Responsible & Authentic',
    text: 'We partner directly with family-run spice gardens, eco-lodges, wildlife conservationists, and ethical safari trackers.',
  },
  {
    icon: Sparkles,
    title: 'Zero Rush Itineraries',
    text: 'Your journey adapts to your rhythm — stay longer watching elephants in Udawalawe or linger over sunset tea in Ella.',
  },
];

export default function About() {
  const { settings } = useSite();

  return (
    <div>
      <SeoHead
        title={settings.seo_about_title}
        description={settings.seo_about_description}
        canonicalPath="/about-us"
        ogImage={settings.about_image_url || '/images/bentota-resort.webp'}
      />

      <section className="page-hero">
        <img
          src={assetUrl(settings.about_image_url || '/images/bentota-resort.webp')}
          alt="Luxury coastal views near Bentota and Moragalla, Sri Lanka"
          className="page-hero-bg"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <span className="eyebrow">Our Heritage &amp; Philosophy</span>
          <h1 className="section-heading">
            About <span className="gold-accent">Serene Srilanka Tours</span>
          </h1>
          <p className="section-subtitle">
            Personalised Sri Lankan journeys crafted with heart, coastal hospitality, and local mastery from Moragalla.
          </p>
        </div>
      </section>

      {/* Company Introduction & Our Story */}
      <section className="section section-dark">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '3.25rem' }}>
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="eyebrow">Our Story</span>
              <h2 className="section-heading" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}>
                From Golden Moragalla Shores to Every Corner of Ceylon
              </h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '1.25rem', lineHeight: 1.8 }}>
                Serene Srilanka Tours began along the palm-fringed shoreline of Moragalla, a quiet coastal gem adjacent to Bentota renowned for its calm coral reef and warm village spirit. Growing up welcoming travellers from across Europe, Australia, and Asia, our founders saw a clear truth: guests don’t simply want to tick landmarks off a checklist — they want to feel Sri Lanka’s soul.
              </p>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem', lineHeight: 1.8 }}>
                Today, we operate curated private tours across the entire island — connecting Colombo, Sigiriya, Polonnaruwa, Kandy, Nuwara Eliya, Ella, Yala, Udawalawe, Galle Fort, Mirissa, Bentota, and Moragalla with seamless comfort and authentic human connection.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginTop: '1.5rem', color: 'var(--gold)', fontWeight: 600 }}>
                <MapPin size={18} />
                <span>Headquartered in Moragalla, Beruwala — Sri Lanka</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
              }}
            >
              <img
                src={assetUrl('/images/sigiriya.webp')}
                alt="Sigiriya Lion Rock ancient fortress in Sri Lanka"
                loading="lazy"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  height: '290px',
                  width: '100%',
                  objectFit: 'cover',
                  border: '1px solid var(--gold-border)',
                }}
              />
              <img
                src={assetUrl('/images/moragalla.webp')}
                alt="Moragalla Beach coastal paradise"
                loading="lazy"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  height: '290px',
                  width: '100%',
                  objectFit: 'cover',
                  marginTop: '2rem',
                  border: '1px solid var(--gold-border)',
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section-elevated">
        <div className="container">
          <div className="grid-2">
            <div className="luxury-card" style={{ padding: '2.4rem', background: '#0F0F0F' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'rgba(255, 196, 0, 0.14)',
                  border: '1px solid var(--gold-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold)',
                  marginBottom: '1.2rem',
                }}
              >
                <Target size={26} />
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '0.85rem' }}>
                Our Mission
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                To craft safe, deeply personalised, and memorable Sri Lankan journeys that showcase the island’s extraordinary biodiversity, UNESCO heritage, highland wonders, and serene coastal beauty while uplifting local communities and preserving natural habitats.
              </p>
            </div>

            <div className="luxury-card" style={{ padding: '2.4rem', background: '#0F0F0F' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  background: 'rgba(255, 196, 0, 0.14)',
                  border: '1px solid var(--gold-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold)',
                  marginBottom: '1.2rem',
                }}
              >
                <Eye size={26} />
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', marginBottom: '0.85rem' }}>
                Our Vision
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                To stand among Sri Lanka’s most trusted boutique private travel curators — celebrated internationally for warm Moragalla hospitality, bespoke craftsmanship, ethical wildlife encounters, and effortless end-to-end concierge excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Travel With Us */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Authentic Experiences</span>
            <h2 className="section-heading">
              Why Travel With <span className="gold-accent">Serene Srilanka Tours</span>
            </h2>
          </div>

          <div className="grid-2">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="luxury-card"
                  style={{ padding: '2rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '12px',
                      background: 'var(--gold)',
                      color: 'var(--black)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', marginBottom: '0.45rem' }}>
                      {p.title}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.7 }}>
                      {p.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.25rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/tours" className="btn btn-gold">
              Explore Our Tour Packages <ArrowRight size={17} />
            </Link>
            <Link to="/book-now" className="btn btn-outline-gold">
              Plan Your Custom Trip
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
