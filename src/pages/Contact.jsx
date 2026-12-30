import { useState } from 'react';
import {
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { apiRequest } from '../utils/api';
import { assetUrl } from '../utils/assets';
import { buildWhatsAppUrl, formatContactWhatsAppMessage } from '../utils/whatsapp';
import SeoHead from '../components/SeoHead';
import Breadcrumbs from '../components/Breadcrumbs';

export default function Contact() {
  const { settings } = useSite();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [waUrl, setWaUrl] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.phone.trim().length < 6) {
      setError('Please enter your phone or WhatsApp number.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest('/inquiries/contact', {
        method: 'POST',
        body: form,
      });

      const url = buildWhatsAppUrl(
        formatContactWhatsAppMessage({
          ...form,
          subject: form.subject.trim() || 'General Sri Lanka Tour Inquiry',
        })
      );
      setWaUrl(url);
      setSuccess(res.message);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setError(err.message || 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SeoHead
        title={settings.seo_contact_title}
        description={settings.seo_contact_description}
        canonicalPath="/contact"
        ogImage="/images/moragalla.webp"
      />

      <section className="page-hero">
        <img
          src={assetUrl('/images/moragalla.webp')}
          alt="Moragalla Beach home of Serene Srilanka Tours"
          className="page-hero-bg"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          <span className="eyebrow">Moragalla Office &amp; 24/7 WhatsApp</span>
          <h1 className="section-heading">
            Contact <span className="gold-accent">Serene Srilanka Tours</span>
          </h1>
          <p className="section-subtitle">
            Connect directly with our Sri Lankan travel consultants in Moragalla for bespoke holiday planning, airport transfers, or excursion guidance.
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
            {/* Contact Info + Map */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div
                style={{
                  background: 'var(--dark-grey)',
                  border: '1px solid var(--gold-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: '2.2rem',
                }}
              >
                <span className="eyebrow">Direct Concierge</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '1.4rem' }}>
                  Moragalla Travel Headquarters
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div className="contact-icon-box"><MapPin size={20} /></div>
                    <div>
                      <p style={{ fontWeight: 600 }}>Office Location</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                        {settings.address || 'Beach Road, Moragalla, Beruwala 12070, Sri Lanka'}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div className="contact-icon-box"><Phone size={20} /></div>
                    <div>
                      <p style={{ fontWeight: 600 }}>WhatsApp &amp; Direct Telephone</p>
                      <a
                        href="https://wa.me/94770121900"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '1rem' }}
                      >
                        {settings.phone_display || '+94 770 121 900'}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div className="contact-icon-box"><Mail size={20} /></div>
                    <div>
                      <p style={{ fontWeight: 600 }}>Company Email</p>
                      <a
                        href={`mailto:${settings.email || 'info@serenesrilankatours.com'}`}
                        style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}
                      >
                        {settings.email || 'info@serenesrilankatours.com'}
                      </a>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.75rem' }}>
                  <a
                    href="https://wa.me/94770121900"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-sm"
                  >
                    <MessageCircle size={16} /> Message on WhatsApp
                  </a>
                  {settings.facebook_url && (
                    <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Facebook">
                      <Facebook size={16} />
                    </a>
                  )}
                  {settings.instagram_url && (
                    <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Instagram">
                      <Instagram size={16} />
                    </a>
                  )}
                  {settings.youtube_url && (
                    <a href={settings.youtube_url} target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="YouTube">
                      <Youtube size={16} />
                    </a>
                  )}
                </div>
              </div>

              {/* Google Maps Embed for Moragalla, Sri Lanka */}
              <div
                style={{
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  border: '1px solid var(--gold-border)',
                  height: '320px',
                  background: '#111',
                }}
              >
                <iframe
                  title="Serene Srilanka Tours - Moragalla, Sri Lanka Map"
                  src="https://www.google.com/maps?q=Moragalla+Beach,+Beruwala,+Sri+Lanka&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(18%) contrast(105%)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div
              style={{
                background: 'var(--dark-grey)',
                border: '1px solid var(--gold-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <span className="eyebrow">Send Us a Message</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                Direct Travel Inquiry
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.6rem' }}>
                Your inquiry is securely recorded and opens in WhatsApp (+94 770 121 900) for rapid reply.
              </p>

              {success ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                  <CheckCircle2 size={48} color="#2ECC71" style={{ margin: '0 auto 0.9rem' }} />
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', marginBottom: '0.5rem' }}>
                    Message Sent Successfully
                  </h3>
                  <p style={{ color: '#D8D8D8', fontSize: '0.92rem', marginBottom: '1.4rem' }}>{success}</p>
                  <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-sm">
                      <MessageCircle size={16} /> Continue in WhatsApp
                    </a>
                    <button type="button" onClick={() => setSuccess('')} className="btn btn-outline-gold btn-sm">
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }} noValidate>
                  <div className="form-group">
                    <label htmlFor="contactName" className="form-label">
                      Name <span className="required-star">*</span>
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      className="form-control"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid-2" style={{ gap: '1rem' }}>
                    <div className="form-group">
                      <label htmlFor="contactEmail" className="form-label">
                        Email <span className="required-star">*</span>
                      </label>
                      <input
                        id="contactEmail"
                        type="email"
                        className="form-control"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contactPhone" className="form-label">
                        Phone / WhatsApp <span className="required-star">*</span>
                      </label>
                      <input
                        id="contactPhone"
                        type="tel"
                        className="form-control"
                        placeholder="+94 77 123 4567"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactSubject" className="form-label">
                      Subject
                    </label>
                    <input
                      id="contactSubject"
                      type="text"
                      className="form-control"
                      placeholder="e.g., Airport Pickup, Private Tour Quote, Moragalla Excursions"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactMessage" className="form-label">
                      Message <span className="required-star">*</span>
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={5}
                      className="form-control"
                      placeholder="Tell us about your Sri Lanka travel plans, dates, or questions..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                    />
                  </div>

                  {error && <p className="form-error">{error}</p>}

                  <button type="submit" disabled={submitting} className="btn btn-gold">
                    <Send size={17} />
                    {submitting ? 'Sending Message...' : 'Send Message & Open WhatsApp'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(255, 196, 0, 0.14);
          border: 1px solid var(--gold-border);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
      `}</style>
    </div>
  );
}
