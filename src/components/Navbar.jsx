import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useSite } from '../context/SiteContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Tours', to: '/tours' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { settings } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 'var(--nav-height)',
        transition: 'background-color 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease',
        backgroundColor: scrolled ? 'rgba(8, 8, 8, 0.94)' : 'rgba(8, 8, 8, 0.45)',
        backdropFilter: 'blur(14px)',
        borderBottom: scrolled
          ? '1px solid rgba(255, 196, 0, 0.28)'
          : '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div
        className="container"
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <Link to="/" aria-label="Serene Srilanka Tours Home">
          <BrandLogo
            size={36}
            logoUrl={settings.logo_url}
            companyName={settings.company_name}
            location={settings.location}
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.75rem',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-sans)',
                fontSize: '0.88rem',
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '0.03em',
                color: isActive ? 'var(--gold)' : '#EAEAEA',
                position: 'relative',
                padding: '0.35rem 0',
                transition: 'color 0.25s ease',
              })}
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: '2px',
                        backgroundColor: 'var(--gold)',
                        borderRadius: '2px',
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="desktop-nav-cta" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
          <a
            href="https://wa.me/94770121900"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.82rem',
              color: '#D4D4D4',
              fontWeight: 500,
            }}
            aria-label="Call or WhatsApp +94 770 121 900"
          >
            <Phone size={14} color="#FFC400" />
            <span>{settings.phone_display || '+94 770 121 900'}</span>
          </a>
          <Link to="/book-now" className="btn btn-gold btn-sm">
            <CalendarCheck size={15} />
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          style={{
            display: 'none',
            background: 'rgba(255, 196, 0, 0.1)',
            border: '1px solid var(--gold-border)',
            color: 'var(--gold)',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              backgroundColor: 'rgba(10, 10, 10, 0.98)',
              borderBottom: '1px solid var(--gold-border-strong)',
              overflow: 'hidden',
            }}
          >
            <nav
              aria-label="Mobile Navigation"
              className="container"
              style={{
                display: 'flex',
                flexDirection: 'column',
                paddingTop: '1rem',
                paddingBottom: '1.75rem',
                gap: '0.4rem',
              }}
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  style={({ isActive }) => ({
                    padding: '0.85rem 1rem',
                    borderRadius: '10px',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'var(--black)' : '#F2F2F2',
                    backgroundColor: isActive ? 'var(--gold)' : 'transparent',
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/book-now"
                className="btn btn-gold"
                style={{ marginTop: '0.8rem', width: '100%' }}
              >
                <CalendarCheck size={17} />
                Book Your Journey
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1040px) {
          .desktop-nav, .desktop-nav-cta {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  );
}
