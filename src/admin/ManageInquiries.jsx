import { useEffect, useState } from 'react';
import { Calendar, Mail, MapPin, MessageCircle, Phone, Trash2, Users } from 'lucide-react';
import { apiRequest } from '../utils/api';

export default function ManageInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const load = async () => {
    const data = await apiRequest(`/admin/inquiries?type=${typeFilter}&status=${statusFilter}`);
    setInquiries(data);
  };

  useEffect(() => {
    load();
  }, [typeFilter, statusFilter]);

  const changeStatus = async (id, status) => {
    await apiRequest(`/admin/inquiries/${id}`, {
      method: 'PATCH',
      body: { status },
    });
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    await apiRequest(`/admin/inquiries/${id}`, { method: 'DELETE' });
    await load();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>Manage Booking &amp; Contact Inquiries</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          Review tour dates, customer contacts, update inquiry progress, or respond via WhatsApp.
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          {['all', 'booking', 'contact'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: '999px',
                border: '1px solid',
                borderColor: typeFilter === t ? 'var(--gold)' : 'rgba(255,255,255,0.14)',
                background: typeFilter === t ? 'var(--gold)' : 'var(--dark-grey)',
                color: typeFilter === t ? 'var(--black)' : '#E5E5E5',
                fontSize: '0.82rem',
                fontWeight: 600,
                textTransform: 'capitalize',
                cursor: 'pointer',
              }}
            >
              {t === 'all' ? 'All Types' : `${t}s`}
            </button>
          ))}
        </div>

        <select
          className="form-control"
          style={{ maxWidth: '210px' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {inquiries.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No inquiries match this filter.</p>
        ) : (
          inquiries.map((inq) => (
            <div
              key={inq.id}
              style={{
                background: 'var(--dark-grey)',
                border: '1px solid',
                borderColor: inq.status === 'new' ? 'var(--gold-border-strong)' : 'rgba(255,255,255,0.08)',
                borderRadius: 'var(--radius-md)',
                padding: '1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                    <span className="gold-pill" style={{ fontSize: '0.72rem', textTransform: 'uppercase' }}>
                      {inq.type}
                    </span>
                    <strong style={{ fontSize: '1.1rem' }}>{inq.fullName}</strong>
                    {inq.country && (
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <MapPin size={13} color="#FFC400" /> {inq.country}
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '0.76rem', color: 'var(--text-subtle)', marginTop: '0.25rem' }}>
                    Received: {new Date(inq.createdAt).toLocaleString()}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <select
                    className="form-control"
                    style={{ width: 'auto', padding: '0.4rem 0.75rem', fontSize: '0.82rem' }}
                    value={inq.status}
                    onChange={(e) => changeStatus(inq.id, e.target.value)}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="completed">Completed</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(inq.id)}
                    className="btn btn-dark btn-sm"
                    style={{ color: 'var(--danger)' }}
                    title="Delete inquiry"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.88rem', color: '#E0E0E0' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Mail size={14} color="#FFC400" /> {inq.email}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Phone size={14} color="#FFC400" /> {inq.phone}
                </span>
                {inq.type === 'booking' && (
                  <>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Users size={14} color="#FFC400" /> {inq.adults} Adults, {inq.children} Children
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Calendar size={14} color="#FFC400" /> {inq.arrivalDate} to {inq.departureDate} ({inq.days}D / {inq.nights}N)
                    </span>
                  </>
                )}
              </div>

              {(inq.selectedTour || inq.subject) && (
                <p style={{ fontSize: '0.9rem', color: 'var(--gold)' }}>
                  <strong>{inq.type === 'booking' ? 'Tour:' : 'Subject:'}</strong> {inq.selectedTour || inq.subject}
                </p>
              )}

              {inq.message && (
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', background: '#111', padding: '0.85rem', borderRadius: '8px' }}>
                  {inq.message}
                </p>
              )}

              <div>
                <a
                  href={`https://wa.me/${inq.phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
                    `Hello ${inq.fullName}, thank you for contacting Serene Srilanka Tours regarding ${
                      inq.selectedTour || inq.subject || 'your Sri Lanka trip'
                    }.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-gold btn-sm"
                >
                  <MessageCircle size={14} /> Reply on WhatsApp
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
