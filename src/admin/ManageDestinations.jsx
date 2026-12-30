import { useEffect, useState } from 'react';
import { Edit3, Plus, Trash2, X } from 'lucide-react';
import { apiRequest } from '../utils/api';
import { useSite } from '../context/SiteContext';

const EMPTY_DEST = {
  id: null,
  name: '',
  location: '',
  region: 'Southern Coast',
  shortDescription: '',
  description: '',
  attractions: '',
  activities: '',
  bestTimeToVisit: '',
  travelInfo: '',
  mainImageUrl: '',
  featured: true,
};

export default function ManageDestinations() {
  const { refreshSiteData } = useSite();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_DEST);
  const [mainFile, setMainFile] = useState(null);
  const [extraFiles, setExtraFiles] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const data = await apiRequest('/admin/destinations');
    setItems(data);
  };

  useEffect(() => {
    load();
  }, []);

  const openNew = () => {
    setForm(EMPTY_DEST);
    setMainFile(null);
    setExtraFiles([]);
    setModalOpen(true);
  };

  const openEdit = (d) => {
    setForm({
      id: d.id,
      name: d.name,
      location: d.location,
      region: d.region,
      shortDescription: d.shortDescription,
      description: d.description,
      attractions: (d.attractions || []).join(', '),
      activities: (d.activities || []).join(', '),
      bestTimeToVisit: d.bestTimeToVisit || '',
      travelInfo: d.travelInfo || '',
      mainImageUrl: d.mainImage,
      featured: d.featured,
    });
    setMainFile(null);
    setExtraFiles([]);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('location', form.location);
      fd.append('region', form.region);
      fd.append('shortDescription', form.shortDescription);
      fd.append('description', form.description);
      fd.append('attractions', form.attractions);
      fd.append('activities', form.activities);
      fd.append('bestTimeToVisit', form.bestTimeToVisit);
      fd.append('travelInfo', form.travelInfo);
      fd.append('featured', String(form.featured));
      if (form.mainImageUrl && !mainFile) fd.append('mainImage', form.mainImageUrl);
      if (mainFile) fd.append('mainImage', mainFile);
      for (const f of extraFiles) fd.append('additionalImages', f);

      if (form.id) {
        await apiRequest(`/admin/destinations/${form.id}`, { method: 'PUT', body: fd });
        setMsg('Destination updated successfully.');
      } else {
        await apiRequest('/admin/destinations', { method: 'POST', body: fd });
        setMsg('Destination created successfully.');
      }
      setModalOpen(false);
      await load();
      await refreshSiteData();
    } catch (err) {
      setMsg(err.message || 'Failed to save destination.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this destination?')) return;
    await apiRequest(`/admin/destinations/${id}`, { method: 'DELETE' });
    await load();
    await refreshSiteData();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>Manage Destinations</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Add, edit, upload photographs, and manage attractions for Sri Lanka locations.
          </p>
        </div>
        <button type="button" onClick={openNew} className="btn btn-gold btn-sm">
          <Plus size={16} /> Add Destination
        </button>
      </div>

      {msg && <div className="gold-pill" style={{ alignSelf: 'flex-start' }}>{msg}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {items.map((d) => (
          <div
            key={d.id}
            style={{
              background: 'var(--dark-grey)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <img src={d.mainImage} alt={d.name} style={{ height: '160px', width: '100%', objectFit: 'cover' }} />
            <div style={{ padding: '1.15rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span className="gold-pill" style={{ alignSelf: 'flex-start', fontSize: '0.72rem' }}>{d.region}</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>{d.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{d.location}</p>
              <div style={{ display: 'flex', gap: '0.6rem', marginTop: 'auto', paddingTop: '0.75rem' }}>
                <button type="button" onClick={() => openEdit(d)} className="btn btn-outline-gold btn-sm" style={{ flex: 1 }}>
                  <Edit3 size={14} /> Edit
                </button>
                <button type="button" onClick={() => handleDelete(d.id)} className="btn btn-dark btn-sm" style={{ color: 'var(--danger)' }}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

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
              maxWidth: '680px',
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
              }}
            >
              <X size={18} />
            </button>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', marginBottom: '1.25rem' }}>
              {form.id ? 'Edit Destination' : 'Add Destination'}
            </h2>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Destination Name *</label>
                  <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Location *</label>
                  <input className="form-control" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Region</label>
                  <input className="form-control" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Best Time to Visit</label>
                  <input className="form-control" value={form.bestTimeToVisit} onChange={(e) => setForm({ ...form, bestTimeToVisit: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Short Description</label>
                <textarea rows={2} className="form-control" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="form-label">Full Description</label>
                <textarea rows={3} className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>

              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Attractions (comma-separated)</label>
                  <input className="form-control" value={form.attractions} onChange={(e) => setForm({ ...form, attractions: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Activities (comma-separated)</label>
                  <input className="form-control" value={form.activities} onChange={(e) => setForm({ ...form, activities: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Travel Information</label>
                <input className="form-control" value={form.travelInfo} onChange={(e) => setForm({ ...form, travelInfo: e.target.value })} />
              </div>

              <div className="grid-2" style={{ gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Main Photograph</label>
                  <input type="file" accept="image/*" className="form-control" onChange={(e) => setMainFile(e.target.files?.[0] || null)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Additional Photos</label>
                  <input type="file" multiple accept="image/*" className="form-control" onChange={(e) => setExtraFiles(Array.from(e.target.files || []))} />
                </div>
              </div>

              <button type="submit" disabled={saving} className="btn btn-gold">
                {saving ? 'Saving...' : 'Save Destination'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
