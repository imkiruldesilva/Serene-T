import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Compass,
  Image,
  Map,
  MessageSquareQuote,
  Plane,
  Star,
} from 'lucide-react';
import { apiRequest } from '../utils/api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentInquiries, setRecentInquiries] = useState([]);

  useEffect(() => {
    Promise.all([apiRequest('/admin/stats'), apiRequest('/admin/inquiries')])
      .then(([s, inq]) => {
        setStats(s);
        if (Array.isArray(inq)) setRecentInquiries(inq.slice(0, 6));
      })
      .catch(() => {});
  }, []);

  const cards = [
    { label: 'Total Inquiries', value: stats?.totalInquiries ?? '—', sub: `${stats?.newInquiries ?? 0} New`, icon: Compass, to: '/admin/inquiries' },
    { label: 'Total Tours', value: stats?.totalTours ?? '—', sub: 'Manage packages', icon: Plane, to: '/admin/tours' },
    { label: 'Total Destinations', value: stats?.totalDestinations ?? '—', sub: 'Island guides', icon: Map, to: '/admin/destinations' },
    { label: 'Gallery Images', value: stats?.totalGalleryImages ?? '—', sub: 'WebP photos', icon: Image, to: '/admin/gallery' },
    { label: 'Total Reviews', value: stats?.totalReviews ?? '—', sub: 'Guest feedback', icon: Star, to: '/admin/reviews' },
    { label: 'Pending Reviews', value: stats?.pendingReviews ?? '—', sub: 'Needs moderation', icon: Clock, to: '/admin/reviews' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '0.25rem' }}>
          Dashboard Overview
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
          Monitor inquiries, tours, destinations, gallery photography, and review moderation.
        </p>
      </div>

      {/* Stat Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              to={c.to}
              style={{
                background: 'var(--dark-grey)',
                border: '1px solid var(--gold-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.45rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                transition: 'border-color 0.25s ease, transform 0.25s ease',
              }}
            >
              <div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{c.label}</p>
                <p style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--gold)', lineHeight: 1.2, margin: '0.2rem 0' }}>
                  {c.value}
                </p>
                <p style={{ fontSize: '0.76rem', color: 'var(--text-subtle)' }}>{c.sub}</p>
              </div>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(255, 196, 0, 0.14)',
                  color: 'var(--gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon size={22} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Inquiries Table */}
      <div
        style={{
          background: 'var(--dark-grey)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem' }}>Recent Inquiries</h2>
          <Link to="/admin/inquiries" className="btn btn-outline-gold btn-sm">
            View All Inquiries
          </Link>
        </div>

        {recentInquiries.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            No inquiries received yet. Booking and contact form submissions will appear here immediately.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left', color: 'var(--gold)' }}>
                  <th style={{ padding: '0.7rem' }}>Type</th>
                  <th style={{ padding: '0.7rem' }}>Customer</th>
                  <th style={{ padding: '0.7rem' }}>Tour / Subject</th>
                  <th style={{ padding: '0.7rem' }}>Dates</th>
                  <th style={{ padding: '0.7rem' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentInquiries.map((inq) => (
                  <tr key={inq.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '0.75rem' }}>
                      <span className="gold-pill" style={{ fontSize: '0.72rem', textTransform: 'capitalize' }}>
                        {inq.type}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem' }}>
                      <strong>{inq.fullName}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{inq.phone}</div>
                    </td>
                    <td style={{ padding: '0.75rem', color: '#E0E0E0' }}>
                      {inq.selectedTour || inq.subject || '—'}
                    </td>
                    <td style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>
                      {inq.arrivalDate ? `${inq.arrivalDate} → ${inq.departureDate}` : '—'}
                    </td>
                    <td style={{ padding: '0.75rem', textTransform: 'capitalize', color: 'var(--gold)' }}>
                      {inq.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
