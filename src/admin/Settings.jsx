import { useEffect, useState } from 'react';
import { KeyRound, Save, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../utils/api';
import { useSite } from '../context/SiteContext';

export default function Settings() {
  const { settings, refreshSiteData } = useSite();
  const [form, setForm] = useState(settings);
  const [logoFile, setLogoFile] = useState(null);
  const [heroFile, setHeroFile] = useState(null);
  const [aboutFile, setAboutFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v !== undefined && v !== null) fd.append(k, String(v));
      });
      if (logoFile) fd.append('logo', logoFile);
      if (heroFile) fd.append('heroImage', heroFile);
      if (aboutFile) fd.append('aboutImage', aboutFile);

      const res = await apiRequest('/admin/settings', { method: 'PUT', body: fd });
      setMsg(res.message || 'Settings saved.');
      await refreshSiteData();
    } catch (err) {
      setMsg(err.message || 'Failed to update settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');
    try {
      const res = await apiRequest('/admin/change-password', {
        method: 'POST',
        body: pwForm,
      });
      setPwMsg(res.message);
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPwErr(err.message || 'Unable to change password.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '920px' }}>
      <div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem' }}>Website Settings &amp; Security</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          Manage contact information, social links, homepage headings, SEO metadata, brand images, and administrator password.
        </p>
      </div>

      <form
        onSubmit={handleSaveSettings}
        style={{
          background: 'var(--dark-grey)',
          border: '1px solid var(--gold-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem' }}>Brand &amp; Contact Settings</h2>

        <div className="grid-2" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Company Name</label>
            <input className="form-control" value={form.company_name || ''} onChange={(e) => setForm({ ...form, company_name: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Tagline</label>
            <input className="form-control" value={form.tagline || ''} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">WhatsApp / Contact Number</label>
            <input className="form-control" value={form.phone_display || ''} onChange={(e) => setForm({ ...form, phone_display: e.target.value, whatsapp_number: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Company Email</label>
            <input className="form-control" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Physical Address</label>
          <input className="form-control" value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>

        <div className="form-group">
          <label className="form-label">Company Description</label>
          <textarea rows={3} className="form-control" value={form.company_description || ''} onChange={(e) => setForm({ ...form, company_description: e.target.value })} />
        </div>

        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginTop: '0.5rem' }}>
          Homepage Content
        </h3>

        <div className="form-group">
          <label className="form-label">Hero Main Heading</label>
          <input className="form-control" value={form.hero_heading || ''} onChange={(e) => setForm({ ...form, hero_heading: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Hero Subheading</label>
          <textarea rows={2} className="form-control" value={form.hero_subheading || ''} onChange={(e) => setForm({ ...form, hero_subheading: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Welcome Section Heading</label>
          <input className="form-control" value={form.welcome_heading || ''} onChange={(e) => setForm({ ...form, welcome_heading: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Welcome Introduction</label>
          <textarea rows={3} className="form-control" value={form.welcome_text || ''} onChange={(e) => setForm({ ...form, welcome_text: e.target.value })} />
        </div>

        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginTop: '0.5rem' }}>
          Social Links &amp; Brand Media
        </h3>

        <div className="grid-3" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Facebook URL</label>
            <input className="form-control" value={form.facebook_url || ''} onChange={(e) => setForm({ ...form, facebook_url: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Instagram URL</label>
            <input className="form-control" value={form.instagram_url || ''} onChange={(e) => setForm({ ...form, instagram_url: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">YouTube URL</label>
            <input className="form-control" value={form.youtube_url || ''} onChange={(e) => setForm({ ...form, youtube_url: e.target.value })} />
          </div>
        </div>

        <div className="grid-3" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Upload Custom Logo</label>
            <input type="file" accept="image/*" className="form-control" onChange={(e) => setLogoFile(e.target.files?.[0] || null)} />
          </div>
          <div className="form-group">
            <label className="form-label">Upload Hero Background</label>
            <input type="file" accept="image/*" className="form-control" onChange={(e) => setHeroFile(e.target.files?.[0] || null)} />
          </div>
          <div className="form-group">
            <label className="form-label">Upload About Page Banner</label>
            <input type="file" accept="image/*" className="form-control" onChange={(e) => setAboutFile(e.target.files?.[0] || null)} />
          </div>
        </div>

        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginTop: '0.5rem' }}>
          SEO Titles &amp; Meta Descriptions
        </h3>

        <div className="grid-2" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Home SEO Title</label>
            <input className="form-control" value={form.seo_home_title || ''} onChange={(e) => setForm({ ...form, seo_home_title: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Tours SEO Title</label>
            <input className="form-control" value={form.seo_tours_title || ''} onChange={(e) => setForm({ ...form, seo_tours_title: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Home SEO Description</label>
            <textarea rows={2} className="form-control" value={form.seo_home_description || ''} onChange={(e) => setForm({ ...form, seo_home_description: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Tours SEO Description</label>
            <textarea rows={2} className="form-control" value={form.seo_tours_description || ''} onChange={(e) => setForm({ ...form, seo_tours_description: e.target.value })} />
          </div>
        </div>

        {msg && <p className="gold-pill" style={{ alignSelf: 'flex-start' }}>{msg}</p>}

        <button type="submit" disabled={saving} className="btn btn-gold" style={{ alignSelf: 'flex-start' }}>
          <Save size={16} /> {saving ? 'Saving Settings...' : 'Save Website Settings'}
        </button>
      </form>

      {/* Security: Change Admin Password */}
      <form
        onSubmit={handleChangePassword}
        style={{
          background: 'var(--dark-grey)',
          border: '1px solid var(--gold-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <ShieldCheck size={22} color="#FFC400" /> Change Administrator Password
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>
          Update your default administrator password regularly. Passwords are encrypted with bcrypt before storage.
        </p>

        <div className="grid-3" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <input
              type="password"
              className="form-control"
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">New Password (8+ chars)</label>
            <input
              type="password"
              minLength={8}
              className="form-control"
              value={pwForm.newPassword}
              onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm New Password</label>
            <input
              type="password"
              minLength={8}
              className="form-control"
              value={pwForm.confirmPassword}
              onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
              required
            />
          </div>
        </div>

        {pwErr && <p className="form-error">{pwErr}</p>}
        {pwMsg && <p className="gold-pill" style={{ alignSelf: 'flex-start' }}>{pwMsg}</p>}

        <button type="submit" className="btn btn-outline-gold btn-sm" style={{ alignSelf: 'flex-start' }}>
          <KeyRound size={15} /> Update Password
        </button>
      </form>
    </div>
  );
}
