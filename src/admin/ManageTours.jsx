import { useEffect, useState } from 'react';
import { Edit3, Eye, EyeOff, Plus, Trash2, X } from 'lucide-react';
import { apiRequest } from '../utils/api';
import { useSite } from '../context/SiteContext';

const EMPTY_FORM = {
  id: null,
  title: '',
  days: 7,
  nights: 6,
  category: 'Island Round Tours',
  shortDescription: '',
  description: '',
  highlights: '',
  destinations: '',
  stops: '',
  priceText: '',
  additionalInfo: '',
  mainImageUrl: '',
  featured: true,
  published: true,
  itinerary: [{ day: 1, title: '', description: '' }],
};

export default function ManageTours() {
  const { refreshSiteData } = useSite();
  const [tours, setTours] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [mainImageFile, setMainImageFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [existingGallery, setExistingGallery] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadTours = async () => {
    const data = await apiRequest('/admin/tours');
    setTours(data);
  };

  useEffect(() => {
    loadTours();
  }, []);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setMainImageFile(null);
    setGalleryFiles([]);
    setExistingGallery([]);
    setModalOpen(true);
  };

  const openEdit = (t) => {
    setForm({
      id: t.id,
      title: t.title,
      days: t.days,
      nights: t.nights,
      category: t.category,
      shortDescription: t.shortDescription,
      description: t.description,
      highlights: (t.highlights || []).join('\n'),
      destinations: (t.destinations || []).join(', '),
      stops: (t.stops || []).join(', '),
      priceText: t.priceText || '',
      additionalInfo: t.additionalInfo || '',
      mainImageUrl: t.mainImage,
      featured: t.featured,
      published: t.published,
      itinerary: t.itinerary?.length ? t.itinerary : [{ day: 1, title: '', description: '' }],
    });
    setExistingGallery(t.galleryImages || []);
    setMainImageFile(null);
    setGalleryFiles([]);
    setModalOpen(true);
  };

  const handleItineraryChange = (idx, field, val) => {
    setForm((prev) => {
      const next = [...prev.itinerary];
      next[idx] = { ...next[idx], [field]: val };
      return { ...prev, itinerary: next };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');

    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('days', String(form.days));
      fd.append('nights', String(form.nights));
      fd.append('category', form.category);
      fd.append('shortDescription', form.shortDescription);
      fd.append('description', form.description);
      fd.append('highlights', form.highlights);
      fd.append('destinations', form.destinations);
      fd.append('stops', form.stops);
      fd.append('priceText', form.priceText);
      fd.append('additionalInfo', form.additionalInfo);
      fd.append('featured', String(form.featured));
      fd.append('published', String(form.published));
      fd.append(
        'itinerary',
        JSON.stringify(
          form.itinerary
            .filter((d) => d.title.trim() || d.description.trim())
            .map((d, idx) => ({ ...d, day: idx + 1 }))
        )
      );
      if (form.mainImageUrl && !mainImageFile) {
        fd.append('mainImage', form.mainImageUrl);
      }
      if (mainImageFile) {
        fd.append('mainImage', mainImageFile);
      }
      fd.append('galleryImages', JSON.stringify(existingGallery));
      for (const file of galleryFiles) {
        fd.append('galleryImages', file);
      }

      if (form.id) {
        await apiRequest(`/admin/tours/${form.id}`, { method: 'PUT', body: fd });
        setFeedback('Tour updated successfully.');
      } else {
        await apiRequest('/admin/tours', { method: 'POST', body: fd });
        setFeedback('New tour created successfully.');
      }

      setModalOpen(false);
      await loadTours();
      await refreshSiteData();
    } catch (err) {
      setFeedback(err.message || 'Failed to save tour.');
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (tour) => {
    const fd = new FormData();
    fd.append('published', String(!tour.published));
    await apiRequest(`/admin/tours/${tour.id}`, { method: 'PUT', body: fd });
    await loadTours();
    await refreshSiteData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this tour permanently?')) return;
    await apiRequest(`/admin/tours/${id}`, { method: 'DELETE' });
    await loadTours();
    await refreshSiteData();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>Manage Tours</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Create, edit, publish/unpublish, and upload images for Sri Lanka tour packages.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn btn-gold btn-sm">
          <Plus size={16} /> Add New Tour
        </button>
      </div>

      {feedback && (
        <div className="gold-pill" style={{ alignSelf: 'flex-start' }}>
          {feedback}
        </div>
      )}

      <div style={{ display: 'grid', gap: '1rem' }}>
        {tours.map((t) => (
          <div
            key={t.id}
            style={{
              background: 'var(--dark-grey)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 'var(--radius-md)',
              padding: '1.15rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 320px' }}>
              <img
                src={t.mainImage}
                alt={t.title}
                style={{ width: '92px', height: '66px', objectFit: 'cover', borderRadius: '10px' }}
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>{t.title}</h3>
                  <span className="gold-pill" style={{ fontSize: '0.72rem' }}>
                    {t.days}D / {t.nights}N
                  </span>
                  {!t.published && (
                    <span style={{ fontSize: '0.72rem', color: 'var(--danger)', fontWeight: 600 }}>
                      UNPUBLISHED
                    </span>
                  )}
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '0.2rem' }}>
                  {t.category} &bull; {(t.stops || []).join(' → ')}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => togglePublish(t)}
                className="btn btn-dark btn-sm"
                title={t.published ? 'Unpublish' : 'Publish'}
              >
                {t.published ? <EyeOff size={15} /> : <Eye size={15} />}
                {t.published ? 'Unpublish' : 'Publish'}
              </button>
              <button type="button" onClick={() => openEdit(t)} className="btn btn-outline-gold btn-sm">
                <Edit3 size={15} /> Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(t.id)}
                className="btn btn-dark btn-sm"
                style={{ color: 'var(--danger)' }}
              >
                <Trash2 size={15} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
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
              maxWidth: '760px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--dark-grey)',
              border: '1px solid var(--gold-border-strong)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              style={{
                position: 'absolute',
                top: '1.15rem',
                right: '1.15rem',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                color: '#FFF',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', marginBottom: '1.25rem' }}>
              {form.id ? 'Edit Tour Package' : 'Add New Tour Package'}
            </h2>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Tour Name *</label>
                  <input
                    className="form-control"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-control"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option>Island Round Tours</option>
                    <option>Cultural &amp; Wildlife</option>
                    <option>Beach Holidays</option>
                    <option>Nature &amp; Adventure</option>
                    <option>Honeymoon Packages</option>
                    <option>Wildlife Safaris</option>
                  </select>
                </div>
              </div>

              <div className="grid-3" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Days *</label>
                  <input
                    type="number"
                    min={1}
                    className="form-control"
                    value={form.days}
                    onChange={(e) => setForm({ ...form, days: Number(e.target.value) })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Nights *</label>
                  <input
                    type="number"
                    min={0}
                    className="form-control"
                    value={form.nights}
                    onChange={(e) => setForm({ ...form, nights: Number(e.target.value) })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Optional Pricing Text</label>
                  <input
                    className="form-control"
                    placeholder="e.g., From USD 890 per person"
                    value={form.priceText}
                    onChange={(e) => setForm({ ...form, priceText: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Short Description</label>
                <textarea
                  rows={2}
                  className="form-control"
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Full Description</label>
                <textarea
                  rows={4}
                  className="form-control"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Destinations (comma-separated)</label>
                  <input
                    className="form-control"
                    placeholder="Colombo, Sigiriya, Kandy, Ella"
                    value={form.destinations}
                    onChange={(e) => setForm({ ...form, destinations: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Ordered Tour Stops (comma-separated)</label>
                  <input
                    className="form-control"
                    placeholder="Colombo, Sigiriya, Kandy, Nuwara Eliya, Ella, Yala, Galle, Moragalla"
                    value={form.stops}
                    onChange={(e) => setForm({ ...form, stops: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Tour Highlights (one per line)</label>
                <textarea
                  rows={3}
                  className="form-control"
                  value={form.highlights}
                  onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                />
              </div>

              {/* Itinerary Builder */}
              <div style={{ border: '1px solid rgba(255,196,0,0.2)', borderRadius: '12px', padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="form-label">Detailed Day-by-Day Itinerary</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        itinerary: [...prev.itinerary, { day: prev.itinerary.length + 1, title: '', description: '' }],
                      }))
                    }
                    className="btn btn-outline-gold btn-sm"
                  >
                    + Add Day
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {form.itinerary.map((item, idx) => (
                    <div key={idx} style={{ background: '#111', padding: '0.85rem', borderRadius: '10px', display: 'grid', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ color: 'var(--gold)', fontSize: '0.85rem' }}>Day {idx + 1}</strong>
                        {form.itinerary.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                itinerary: prev.itinerary.filter((_, i) => i !== idx),
                              }))
                            }
                            style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.78rem' }}
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <input
                        className="form-control"
                        placeholder="Day title"
                        value={item.title}
                        onChange={(e) => handleItineraryChange(idx, 'title', e.target.value)}
                      />
                      <textarea
                        rows={2}
                        className="form-control"
                        placeholder="Day activities & highlights"
                        value={item.description}
                        onChange={(e) => handleItineraryChange(idx, 'description', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Additional Information / Inclusions</label>
                <textarea
                  rows={2}
                  className="form-control"
                  value={form.additionalInfo}
                  onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })}
                />
              </div>

              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Main Cover Image (Upload WebP/JPG/PNG)</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control"
                    onChange={(e) => setMainImageFile(e.target.files?.[0] || null)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Additional Gallery Images</label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="form-control"
                    onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  Featured on Homepage
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  />
                  Published (Visible to Visitors)
                </label>
              </div>

              <button type="submit" disabled={saving} className="btn btn-gold">
                {saving ? 'Saving Tour...' : form.id ? 'Update Tour Package' : 'Create Tour Package'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
