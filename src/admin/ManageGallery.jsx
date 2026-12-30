import { useEffect, useState } from 'react';
import { Edit3, Plus, Trash2, UploadCloud, X } from 'lucide-react';
import { apiRequest } from '../utils/api';

const CATEGORIES = [
  'Beaches',
  'Wildlife',
  'Mountains',
  'Waterfalls',
  'Culture',
  'Adventure',
  'Hotels and Resorts',
];

export default function ManageGallery() {
  const [images, setImages] = useState([]);
  const [filterCat, setFilterCat] = useState('All');
  const [uploadFiles, setUploadFiles] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Beaches');
  const [source, setSource] = useState('Serene Srilanka Tours');
  const [license, setLicense] = useState('All Rights Reserved');
  const [uploading, setUploading] = useState(false);

  const [editing, setEditing] = useState(null);
  const [editFile, setEditFile] = useState(null);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const data = await apiRequest('/gallery');
    setImages(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadFiles.length) return;
    setUploading(true);
    setMsg('');
    try {
      const fd = new FormData();
      fd.append('title', title);
      fd.append('description', description);
      fd.append('category', category);
      fd.append('source', source);
      fd.append('license', license);
      for (const f of uploadFiles) fd.append('images', f);
      await apiRequest('/admin/gallery', { method: 'POST', body: fd });
      setUploadFiles([]);
      setTitle('');
      setDescription('');
      setMsg('Images uploaded and optimized to WebP successfully.');
      await load();
    } catch (err) {
      setMsg(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editing) return;
    const fd = new FormData();
    fd.append('title', editing.title);
    fd.append('description', editing.description);
    fd.append('category', editing.category);
    fd.append('source', editing.source);
    fd.append('license', editing.license);
    if (editFile) fd.append('image', editFile);
    await apiRequest(`/admin/gallery/${editing.id}`, { method: 'PUT', body: fd });
    setEditing(null);
    setEditFile(null);
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this image from gallery?')) return;
    await apiRequest(`/admin/gallery/${id}`, { method: 'DELETE' });
    await load();
  };

  const visible = filterCat === 'All' ? images : images.filter((i) => i.category === filterCat);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>Manage Gallery</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          Upload single or multiple authentic Sri Lankan photographs (auto-optimized to WebP), categorize, and maintain source attribution.
        </p>
      </div>

      {/* Multi-Image Upload Card */}
      <form
        onSubmit={handleUpload}
        style={{
          background: 'var(--dark-grey)',
          border: '1px solid var(--gold-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <UploadCloud size={20} color="#FFC400" /> Upload Gallery Photographs
        </h2>

        <div className="grid-3" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Select Images (Multiple Allowed) *</label>
            <input
              type="file"
              multiple
              accept="image/*"
              className="form-control"
              onChange={(e) => setUploadFiles(Array.from(e.target.files || []))}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-control" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Image Title</label>
            <input
              className="form-control"
              placeholder="e.g., Sunset at Moragalla Reef"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
        </div>

        <div className="grid-3" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Description</label>
            <input
              className="form-control"
              placeholder="Short caption..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Source</label>
            <input className="form-control" value={source} onChange={(e) => setSource(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Licence Information</label>
            <input className="form-control" value={license} onChange={(e) => setLicense(e.target.value)} />
          </div>
        </div>

        {msg && <p className="gold-pill" style={{ alignSelf: 'flex-start' }}>{msg}</p>}

        <button type="submit" disabled={uploading} className="btn btn-gold btn-sm" style={{ alignSelf: 'flex-start' }}>
          <Plus size={16} /> {uploading ? 'Optimizing & Uploading...' : 'Upload to Gallery'}
        </button>
      </form>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {['All', ...CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilterCat(c)}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '999px',
              border: '1px solid',
              borderColor: filterCat === c ? 'var(--gold)' : 'rgba(255,255,255,0.14)',
              background: filterCat === c ? 'var(--gold)' : 'transparent',
              color: filterCat === c ? 'var(--black)' : '#E0E0E0',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.15rem' }}>
        {visible.map((img) => (
          <div
            key={img.id}
            style={{
              background: 'var(--dark-grey)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <img src={img.imageUrl} alt={img.title} style={{ height: '165px', width: '100%', objectFit: 'cover' }} />
            <div style={{ padding: '0.9rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <span className="gold-pill" style={{ alignSelf: 'flex-start', fontSize: '0.7rem' }}>{img.category}</span>
              <strong style={{ fontSize: '0.92rem' }}>{img.title}</strong>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>{img.license}</p>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(img);
                    setEditFile(null);
                  }}
                  className="btn btn-outline-gold btn-sm"
                  style={{ flex: 1 }}
                >
                  <Edit3 size={14} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(img.id)}
                  className="btn btn-dark btn-sm"
                  style={{ color: 'var(--danger)' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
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
              maxWidth: '520px',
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
              Edit Gallery Image
            </h2>
            <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input className="form-control" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-control" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea rows={2} className="form-control" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Source</label>
                <input className="form-control" value={editing.source} onChange={(e) => setEditing({ ...editing, source: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">License</label>
                <input className="form-control" value={editing.license} onChange={(e) => setEditing({ ...editing, license: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Replace Image File (Optional)</label>
                <input type="file" accept="image/*" className="form-control" onChange={(e) => setEditFile(e.target.files?.[0] || null)} />
              </div>
              <button type="submit" className="btn btn-gold">Save Changes</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
