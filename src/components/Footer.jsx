import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useSite } from '../context/SiteContext';

const POPULAR_DEST_LINKS = [
  { name: 'Moragalla Beach', to: '/destinations/moragalla' },
  { name: 'Sigiriya Rock', to: '/destinations/sigiriya' },
  { name: 'Ella Highlands', to: '/destinations/ella' },
  { name: 'Kandy Sacred City', to: '/destinations/kandy' },
  { name: 'Galle Fort', to: '/destinations/galle-fort' },
  { name: 'Yala National Park', to: '/destinations/yala-national-park' },
  { name: 'Bentota Coast', to: '/destinations/bentota' },
  { name: 'Mirissa Whales', to: '/destinations/mirissa' },
];

export default function Footer() {
  const { settings } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#050505',
        borderTop: '1px solid rgba(255, 196, 0, 0.2)',
        paddingTop: '4.5rem',
        paddingBottom: '2rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
            paddingBottom: '3.25rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          {/* Brand Column */}
          <div>
            <Link to="/">
              <BrandLogo
                size={42}
                logoUrl={settings.logo_url}
                companyName={settings.company_name}
                location={settings.location}
              />
            </Link>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.9rem',
                marginTop: '1.15rem',
                lineHeight: 1.7,
              }}
            >
              {settings.company_description}
            </p>
            <div style={{ display: 'flex', gap: '0.7rem', marginTop: '1.35rem' }}>
              {settings.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="footer-social-btn"
                >
                  <Facebook size={17} />
                </a>
              )}
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="footer-social-btn"
                >
                  <Instagram size={17} />
                </a>
              )}
              {settings.youtube_url && (
                <a
                  href={settings.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="footer-social-btn"
                >
                  <Youtube size={17} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="footer-col-title">Quick Navigation</h3>
            <ul className="footer-link-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/tours">Sri Lanka Tour Packages</Link></li>
              <li><Link to="/destinations">Destinations Guide</Link></li>
              <li><Link to="/gallery">Photography Gallery</Link></li>
              <li><Link to="/book-now">Book Your Journey</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="footer-col-title">Popular Destinations</h3>
            <ul className="footer-link-list">
              {POPULAR_DEST_LINKS.map((d) => (
                <li key={d.to}>
                  <Link to={d.to}>{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & WhatsApp */}
          <div>
            <h3 className="footer-col-title">Moragalla Concierge</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                <MapPin size={17} color="#FFC400" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{settings.address || 'Beach Road, Moragalla, Beruwala, Sri Lanka'}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
                <Phone size={17} color="#FFC400" style={{ flexShrink: 0 }} />
                <a href="tel:+94770121900" style={{ color: '#FFFFFF', fontWeight: 500 }}>
                  {settings.phone_display || '+94 770 121 900'}
                </a>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
                <Mail size={17} color="#FFC400" style={{ flexShrink: 0 }} />
                <a href={`mailto:${settings.email || 'info@serenesrilankatours.com'}`}>
                  {settings.email || 'info@serenesrilankatours.com'}
                </a>
              </div>

              <a
                href="https://wa.me/94770121900"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-sm"
                style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}
              >
                <MessageCircle size={16} />
                WhatsApp +94 770 121 900
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div
          style={{
            paddingTop: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.83rem',
            color: 'var(--text-subtle)',
          }}
        >
          <p>
            &copy; {year} <strong style={{ color: '#FFFFFF' }}>{settings.company_name}</strong> — Moragalla, Sri Lanka. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">
              Sitemap
            </a>
            <Link
              to="/admin"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: '#888888',
              }}
            >
              <ShieldCheck size={14} /> Admin Portal
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-col-title {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          color: var(--gold);
          margin-bottom: 1.15rem;
          font-weight: 600;
        }
        .footer-link-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .footer-link-list a {
          color: var(--text-muted);
          font-size: 0.9rem;
          transition: color 0.25s ease, padding-left 0.25s ease;
        }
        .footer-link-list a:hover {
          color: var(--gold);
          padding-left: 4px;
        }
        .footer-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--dark-grey);
          border: 1px solid rgba(255, 196, 0, 0.25);
          color: var(--gold);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
        }
        .footer-social-btn:hover {
          background: var(--gold);
          color: var(--black);
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
}
