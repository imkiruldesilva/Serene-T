import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Info, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { apiRequest } from '../utils/api';
import { assetUrl } from '../utils/assets';
import {
  calculateDaysAndNights,
  getNextDayIsoDate,
  getTomorrowIsoDate,
  validateFutureTravelDates,
} from '../utils/dates';
import { buildWhatsAppUrl, formatBookingWhatsAppMessage } from '../utils/whatsapp';
import SeoHead from '../components/SeoHead';
import Breadcrumbs from '../components/Breadcrumbs';

export default function BookNow() {
  const { settings, tours } = useSite();
  const [searchParams] = useSearchParams();
  const preselectedTour = searchParams.get('tour') || '';

  const tomorrowIso = getTomorrowIsoDate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    adults: 2,
    children: 0,
    selectedTour: preselectedTour || '',
    arrivalDate: '',
    departureDate: '',
    requirements: '',
  });

  useEffect(() => {
    if (preselectedTour) {
      setForm((prev) => ({ ...prev, selectedTour: preselectedTour }));
    }
  }, [preselectedTour]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [whatsappHref, setWhatsappHref] = useState('');

  const { days, nights } = useMemo(
    () => calculateDaysAndNights(form.arrivalDate, form.departureDate),
    [form.arrivalDate, form.departureDate]
  );

  const liveDateError = useMemo(() => {
    if (!form.arrivalDate && !form.departureDate) return '';
    if (form.arrivalDate && form.arrivalDate < tomorrowIso) {
      return 'Arrival date must be tomorrow or a future date. Past dates cannot be selected.';
    }
    if (form.arrivalDate && form.departureDate && form.departureDate <= form.arrivalDate) {
      return 'Departure date must be strictly after your arrival date.';
    }
    return '';
  }, [form.arrivalDate, form.departureDate, tomorrowIso]);

  const tourOptions = useMemo(() => {
    const list = tours.map((t) => `${t.title} – ${t.days} Days / ${t.nights} Nights`);
    if (preselectedTour && !list.includes(preselectedTour)) {
      list.unshift(preselectedTour);
    }
    list.push('Custom Sri Lanka Private Tour');
    return list;
  }, [tours, preselectedTour]);

  const minDepartureIso = form.arrivalDate
    ? getNextDayIsoDate(form.arrivalDate)
    : getNextDayIsoDate(tomorrowIso);

  const handleArrivalChange = (val) => {
    setForm((prev) => {
      const next = { ...prev, arrivalDate: val };
      if (next.departureDate && val && next.departureDate <= val) {
        next.departureDate = getNextDayIsoDate(val);
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.phone.trim().length < 6) {
      setError('Please enter a valid WhatsApp or contact number.');
      return;
    }
    if (form.country.trim().length < 2) {
      setError('Please enter your country.');
      return;
    }
    if (!form.selectedTour) {
      setError('Please select a tour package.');
      return;
    }

    const dateErr = validateFutureTravelDates(form.arrivalDate, form.departureDate);
    if (dateErr) {
      setError(dateErr);
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest('/inquiries/booking', {
        method: 'POST',
        body: {
          ...form,
          adults: Number(form.adults),
          children: Number(form.children),
          days,
          nights,
        },
      });

      const waUrl = buildWhatsAppUrl(
        formatBookingWhatsAppMessage({
          ...form,
          days,
          nights,
        })
      );
      setWhatsappHref(waUrl);
      setSubmittedRecord(res);

      // Automatically open WhatsApp with formatted booking inquiry
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setError(err.message || 'Could not submit inquiry. Please verify your details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SeoHead
        title={settings.seo_booking_title}
        description={settings.seo_booking_description}
        canonicalPath="/book-now"
        ogImage="/images/moragalla-hero.webp"
      />

      <section className="page-hero">
        <img
          src={assetUrl('/images/moragalla-hero.webp')}
          alt="Book your Sri Lanka holiday with Serene Srilanka Tours"
          className="page-hero-bg"
        />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Breadcrumbs items={[{ label: 'Book Now' }]} />
          <span className="eyebrow">Tailored Travel Inquiry</span>
          <h1 className="section-heading">
            Book Your <span className="gold-accent">Sri Lankan Journey</span>
          </h1>
          <p className="section-subtitle">
            Share your preferred travel dates, group size, and selected tour. Your inquiry goes directly to our Moragalla team and WhatsApp concierge.
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.55fr) minmax(0, 0.9fr)',
              gap: '2.5rem',
              alignItems: 'start',
            }}
            className="booking-grid"
          >
            {/* Booking Form Card */}
            <div
              style={{
                background: 'var(--dark-grey)',
                border: '1px solid var(--gold-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {submittedRecord ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                  <CheckCircle2 size={54} color="#2ECC71" style={{ margin: '0 auto 1rem' }} />
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '0.75rem' }}>
                    Booking Inquiry Received
                  </h2>
                  <p style={{ color: '#E2E2E2', maxWidth: '540px', margin: '0 auto 1.25rem', lineHeight: 1.75 }}>
                    {submittedRecord.message}
                  </p>
                  <div
                    style={{
                      background: 'rgba(255, 196, 0, 0.08)',
                      border: '1px solid var(--gold-border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1rem 1.25rem',
                      marginBottom: '1.75rem',
                      fontSize: '0.9rem',
                      color: 'var(--gold-light)',
                    }}
                  >
                    <strong>Important Notice:</strong> Submitting an inquiry does not automatically confirm a reservation. Serene Srilanka Tours will contact you promptly to confirm vehicle, guide, and hotel availability.
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-gold"
                    >
                      <MessageCircle size={18} /> Open Inquiry in WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRecord(null);
                        setForm({
                          fullName: '',
                          email: '',
                          phone: '',
                          country: '',
                          adults: 2,
                          children: 0,
                          selectedTour: '',
                          arrivalDate: '',
                          departureDate: '',
                          requirements: '',
                        });
                      }}
                      className="btn btn-outline-gold"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }} noValidate>
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.7rem', marginBottom: '0.3rem' }}>
                      Guest &amp; Trip Details
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                      Fields marked with <span style={{ color: 'var(--gold)' }}>*</span> are required.
                    </p>
                  </div>

                  <div className="grid-2" style={{ gap: '1.15rem' }}>
                    <div className="form-group">
                      <label htmlFor="fullName" className="form-label">
                        1. Full Name <span className="required-star">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        className="form-control"
                        placeholder="Your full name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        2. Email Address <span className="required-star">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        className="form-control"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: '1.15rem' }}>
                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">
                        3. WhatsApp / Contact Number <span className="required-star">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        className="form-control"
                        placeholder="+44 7700 900077"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="country" className="form-label">
                        4. Country <span className="required-star">*</span>
                      </label>
                      <input
                        id="country"
                        type="text"
                        className="form-control"
                        placeholder="e.g., United Kingdom, Germany, Australia"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: '1.15rem' }}>
                    <div className="form-group">
                      <label htmlFor="adults" className="form-label">
                        5. Number of Adults <span className="required-star">*</span>
                      </label>
                      <input
                        id="adults"
                        type="number"
                        min={1}
                        max={50}
                        className="form-control"
                        value={form.adults}
                        onChange={(e) => setForm({ ...form, adults: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="children" className="form-label">
                        6. Number of Children
                      </label>
                      <input
                        id="children"
                        type="number"
                        min={0}
                        max={50}
                        className="form-control"
                        value={form.children}
                        onChange={(e) => setForm({ ...form, children: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="selectedTour" className="form-label">
                      7. Selected Tour <span className="required-star">*</span>
                    </label>
                    <select
                      id="selectedTour"
                      className="form-control"
                      value={form.selectedTour}
                      onChange={(e) => setForm({ ...form, selectedTour: e.target.value })}
                      required
                    >
                      <option value="">-- Choose a Tour Package --</option>
                      {tourOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid-2" style={{ gap: '1.15rem' }}>
                    <div className="form-group">
                      <label htmlFor="arrivalDate" className="form-label">
                        8. Arrival Date (Future Only) <span className="required-star">*</span>
                      </label>
                      <input
                        id="arrivalDate"
                        type="date"
                        min={tomorrowIso}
                        className="form-control"
                        value={form.arrivalDate}
                        onChange={(e) => handleArrivalChange(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="departureDate" className="form-label">
                        9. Departure Date <span className="required-star">*</span>
                      </label>
                      <input
                        id="departureDate"
                        type="date"
                        min={minDepartureIso}
                        className="form-control"
                        value={form.departureDate}
                        onChange={(e) => setForm({ ...form, departureDate: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {liveDateError && (
                    <p
                      className="form-error"
                      role="alert"
                      style={{
                        background: 'rgba(255, 90, 90, 0.1)',
                        border: '1px solid rgba(255, 90, 90, 0.35)',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    >
                      {liveDateError}
                    </p>
                  )}

                  <div className="grid-2" style={{ gap: '1.15rem' }}>
                    <div className="form-group">
                      <label htmlFor="daysCalc" className="form-label">
                        10. Number of Days (Auto-calculated)
                      </label>
                      <input
                        id="daysCalc"
                        type="text"
                        readOnly
                        className="form-control"
                        value={days > 0 ? `${days} Days` : 'Select valid dates'}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="nightsCalc" className="form-label">
                        11. Number of Nights (Auto-calculated)
                      </label>
                      <input
                        id="nightsCalc"
                        type="text"
                        readOnly
                        className="form-control"
                        value={nights > 0 ? `${nights} Nights` : 'Select valid dates'}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="requirements" className="form-label">
                      12. Additional Requirements
                    </label>
                    <textarea
                      id="requirements"
                      rows={4}
                      className="form-control"
                      placeholder="Hotel star preference (3-star, 4-star, 5-star boutique), dietary preferences, airport flight details, child seats, or special occasions..."
                      value={form.requirements}
                      onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                    />
                  </div>

                  {error && (
                    <p
                      className="form-error"
                      role="alert"
                      style={{
                        background: 'rgba(255, 90, 90, 0.1)',
                        border: '1px solid rgba(255, 90, 90, 0.35)',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    >
                      {error}
                    </p>
                  )}

                  <button type="submit" disabled={submitting} className="btn btn-gold" style={{ marginTop: '0.5rem' }}>
                    <Send size={17} />
                    {submitting ? 'Submitting Booking Inquiry...' : 'Submit Booking Inquiry & Open WhatsApp'}
                  </button>
                </form>
              )}
            </div>

            {/* Right Information Panel */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div
                style={{
                  background: 'linear-gradient(155deg, #161616 0%, #0B0B0B 100%)',
                  border: '1px solid var(--gold-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem',
                }}
              >
                <span className="eyebrow">How Booking Works</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', marginBottom: '1rem' }}>
                  Personalised Confirmation Process
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <li style={{ display: 'flex', gap: '0.75rem' }}>
                    <Calendar size={19} color="#FFC400" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>Select arrival tomorrow or later. Our system automatically computes days &amp; nights.</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.75rem' }}>
                    <MessageCircle size={19} color="#FFC400" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>Upon submitting, your inquiry saves safely and opens directly in WhatsApp (+94 770 121 900).</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.75rem' }}>
                    <ShieldCheck size={19} color="#FFC400" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>Our Moragalla specialists verify guide &amp; hotel availability and reply before final confirmation.</span>
                  </li>
                </ul>
              </div>

              <div
                style={{
                  background: 'rgba(255, 196, 0, 0.08)',
                  border: '1px solid var(--gold-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.75rem',
                  display: 'flex',
                  gap: '0.85rem',
                  alignItems: 'flex-start',
                }}
              >
                <Info size={20} color="#FFC400" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', marginBottom: '0.35rem' }}>
                    Instant WhatsApp Assistance
                  </h3>
                  <p style={{ color: '#D8D8D8', fontSize: '0.88rem', marginBottom: '1rem' }}>
                    Prefer speaking directly with our Sri Lanka travel designer?
                  </p>
                  <a
                    href="https://wa.me/94770121900"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-gold btn-sm"
                  >
                    <MessageCircle size={15} /> +94 770 121 900
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .booking-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
