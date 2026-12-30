import { useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import {
  Compass,
  ExternalLink,
  Image,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  MessageSquareQuote,
  Plane,
  Settings,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/BrandLogo';
import SeoHead from '../components/SeoHead';

const ADMIN_LINKS = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Tours', to: '/admin/tours', icon: Plane },
  { label: 'Destinations', to: '/admin/destinations', icon: Map },
  { label: 'Gallery', to: '/admin/gallery', icon: Image },
  { label: 'Reviews', to: '/admin/reviews', icon: MessageSquareQuote },
  { label: 'Inquiries', to: '/admin/inquiries', icon: Compass },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export default function AdminLayout() {
  const { admin, checking, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  if (checking) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#080808' }}>
        <p style={{ color: 'var(--gold)' }}>Loading Serene Admin Console...</p>
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin" replace />;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/admin');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#0A0A0A', color: '#FFFFFF' }}>
      <SeoHead title="Admin Dashboard | Serene Srilanka Tours" noIndex />

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div
          style={{
            padding: '1.4rem 1.25rem',
            borderBottom: '1px solid rgba(255, 196, 0, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <BrandLogo size={32} showText />
          <button
            type="button"
            className="admin-mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: 'var(--gold)',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <nav style={{ padding: '1rem 0.85rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.82rem 1rem',
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 700 : 500,
                  backgroundColor: isActive ? 'var(--gold)' : 'transparent',
                  color: isActive ? 'var(--black)' : '#D6D6D6',
                  transition: 'all 0.2s ease',
                })}
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div
          style={{
            padding: '1rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
          }}
        >
          <Link to="/" target="_blank" className="btn btn-dark btn-sm" style={{ width: '100%' }}>
            <ExternalLink size={15} /> View Live Website
          </Link>
          <button type="button" onClick={handleLogout} className="btn btn-outline-gold btn-sm" style={{ width: '100%' }}>
            <LogOut size={15} /> Logout ({admin.username})
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <header
          style={{
            height: '68px',
            borderBottom: '1px solid rgba(255, 196, 0, 0.16)',
            background: '#080808',
            padding: '0 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              style={{
                display: 'none',
                background: 'rgba(255, 196, 0, 0.12)',
                border: '1px solid var(--gold-border)',
                color: 'var(--gold)',
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Menu size={20} />
            </button>
            <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--gold)' }}>
              Serene Srilanka Tours — Admin Console
            </span>
          </div>

          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Signed in as <strong style={{ color: '#FFFFFF' }}>{admin.username}</strong>
          </span>
        </header>

        <main style={{ padding: 'clamp(1.25rem, 3vw, 2.25rem)', flex: 1 }}>
          <Outlet />
        </main>
      </div>

      <style>{`
        .admin-sidebar {
          width: 268px;
          flex-shrink: 0;
          background: #121212;
          border-right: 1px solid rgba(255, 196, 0, 0.22);
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
        }
        @media (max-width: 960px) {
          .admin-sidebar {
            position: fixed;
            left: -280px;
            top: 0;
            bottom: 0;
            z-index: 3000;
            transition: left 0.3s ease;
          }
          .admin-sidebar.open {
            left: 0;
          }
          .admin-mobile-toggle, .admin-mobile-close {
            display: inline-flex !important;
          }
        }
      `}</style>
    </div>
  );
}
