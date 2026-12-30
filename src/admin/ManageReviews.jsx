import { useEffect, useState } from 'react';
import { Check, Edit3, Star, Trash2, X, XCircle } from 'lucide-react';
import { apiRequest } from '../utils/api';

export default function ManageReviews() {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);

  const load = async (status = filter) => {
    const data = await apiRequest(`/admin/reviews?status=${status}`);
    setReviews(data);
  };

  useEffect(() => {
    load(filter);
  }, [filter]);

  const setStatus = async (id, status) => {
    await apiRequest(`/admin/reviews/${id}`, {
      method: 'PUT',
      body: { status },
    });
    await load(filter);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editing) return;
    await apiRequest(`/admin/reviews/${editing.id}`, {
      method: 'PUT',
      body: {
        customerName: editing.customerName,
        country: editing.country,
        rating: Number(editing.rating),
        description: editing.description,
        status: editing.status,
      },
    });
    setEditing(null);
    await load(filter);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review permanently?')) return;
    await apiRequest(`/admin/reviews/${id}`, { method: 'DELETE' });
    await load(filter);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>Customer Reviews Moderation</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          Approve, reject, edit, or delete guest reviews. Only approved reviews are visible publicly.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        {['all', 'pending', 'approved', 'rejected'].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            style={{
              padding: '0.5rem 1.05rem',
              borderRadius: '999px',
              border: '1px solid',
              borderColor: filter === st ? 'var(--gold)' : 'rgba(255,255,255,0.14)',
              background: filter === st ? 'var(--gold)' : 'var(--dark-grey)',
              color: filter === st ? 'var(--black)' : '#E5E5E5',
              fontSize: '0.82rem',
              fontWeight: 600,
              textTransform: 'capitalize',
              cursor: 'pointer',
            }}
          >
            {st}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {reviews.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No reviews in this filter.</p>
        ) : (
          reviews.map((r) => (
            <div
              key={r.id}
              style={{
                background: 'var(--dark-grey)',
                border: '1px solid',
                borderColor:
                  r.status === 'pending'
                    ? 'var(--gold-border-strong)'
                    : 'rgba(255,255,255,0.08)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <strong style={{ fontSize: '1.05rem' }}>{r.customerName}</strong>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>({r.country})</span>
                    <span
                      className="gold-pill"
                      style={{
                        fontSize: '0.72rem',
                        textTransform: 'capitalize',
                        color:
                          r.status === 'approved'
                            ? '#2ECC71'
                            : r.status === 'rejected'
                            ? '#FF5A5A'
                            : '#FFC400',
                      }}
                    >
                      {r.status}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.2rem', marginTop: '0.35rem' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill={i < r.rating ? '#FFC400' : 'transparent'} color="#FFC400" />
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {r.status !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => setStatus(r.id, 'approved')}
                      className="btn btn-gold btn-sm"
                    >
                      <Check size={14} /> Approve
                    </button>
                  )}
                  {r.status !== 'rejected' && (
                    <button
                      type="button"
                      onClick={() => setStatus(r.id, 'rejected')}
                      className="btn btn-dark btn-sm"
                      style={{ color: '#FFB020' }}
                    >
                      <XCircle size={14} /> Reject
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditing(r)}
                    className="btn btn-outline-gold btn-sm"
                  >
                    <Edit3 size={14} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(r.id)}
                    className="btn btn-dark btn-sm"
                    style={{ color: 'var(--danger)' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p style={{ color: '#E2E2E2', fontSize: '0.92rem', lineHeight: 1.65 }}>
                “{r.description}”
              </p>
            </div>
          ))
        )}
      </div>

      {editing && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 3500,
            background: 'rgba(0,0,0,0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '500px',
              background: 'var(--dark-grey)',
              border: '1px solid var(--gold-border-strong)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setEditing(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                color: '#FFF',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', marginBottom: '1rem' }}>
              Edit Review
            </h2>
            <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="form-group">
                <label className="form-label">Customer Name</label>
                <input className="form-control" value={editing.customerName} onChange={(e) => setEditing({ ...editing, customerName: e.target.value })} required />
              </div>
              <div className="grid-2" style={{ gap: '0.9rem' }}>
                <div className="form-group">
                  <label className="form-label">Country</label>
                  <input className="form-control" value={editing.country} onChange={(e) => setEditing({ ...editing, country: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Rating (1-5)</label>
                  <input type="number" min={1} max={5} className="form-control" value={editing.rating} onChange={(e) => setEditing({ ...editing, rating: e.target.value })} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-control" value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Review Text</label>
                <textarea rows={4} className="form-control" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} required />
              </div>
              <button type="submit" className="btn btn-gold">Save Review</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
