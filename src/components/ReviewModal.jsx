import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CheckCircle2, Star, X } from 'lucide-react';
import { apiRequest } from '../utils/api';

export default function ReviewModal({ isOpen, onClose }) {
  const [customerName, setCustomerName] = useState('');
  const [country, setCountry] = useState('');
  const [rating, setRating] = useState(5);
  const [description, setDescription] = useState('');
  const [profileImage, setProfileImage] = useState(null);
  const [website, setWebsite] = useState(''); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (customerName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (country.trim().length < 2) {
      setError('Please enter your country.');
      return;
    }
    if (description.trim().length < 15) {
      setError('Please share at least 15 characters about your experience.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('customerName', customerName.trim());
      formData.append('country', country.trim());
      formData.append('rating', String(rating));
      formData.append('description', description.trim());
      formData.append('website', website);
      if (profileImage) {
        formData.append('profileImage', profileImage);
      }

      const res = await apiRequest('/reviews', {
        method: 'POST',
        body: formData,
      });

      setSuccessMsg(res.message);
      setCustomerName('');
      setCountry('');
      setRating(5);
      setDescription('');
      setProfileImage(null);
    } catch (err) {
      setError(err.message || 'Unable to submit review right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Write a Customer Review"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            backgroundColor: 'rgba(0, 0, 0, 0.82)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '540px',
              background: 'var(--dark-grey)',
              border: '1px solid var(--gold-border-strong)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem',
              position: 'relative',
              maxHeight: '92vh',
              overflowY: 'auto',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close review modal"
              style={{
                position: 'absolute',
                top: '1.15rem',
                right: '1.15rem',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                color: '#FFFFFF',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            <span className="eyebrow">Share Your Journey</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.7rem', marginBottom: '0.4rem' }}>
              Write a Traveller Review
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.4rem' }}>
              Tell future travellers about your tour across Sri Lanka. Reviews are verified before publishing.
            </p>

            {successMsg ? (
              <div
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(46, 204, 113, 0.12)',
                  border: '1px solid rgba(46, 204, 113, 0.4)',
                  textAlign: 'center',
                }}
              >
                <CheckCircle2 size={40} color="#2ECC71" style={{ margin: '0 auto 0.75rem' }} />
                <p style={{ fontWeight: 600, color: '#FFFFFF', marginBottom: '0.4rem' }}>
                  Review Submitted Successfully
                </p>
                <p style={{ fontSize: '0.88rem', color: '#D5D5D5' }}>{successMsg}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessMsg('');
                    onClose();
                  }}
                  className="btn btn-gold btn-sm"
                  style={{ marginTop: '1.1rem' }}
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ display: 'none' }}
                />

                <div className="grid-2" style={{ gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">
                      Your Name <span className="required-star">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., Emma Watson"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Country <span className="required-star">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., United Kingdom"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Your Rating <span className="required-star">*</span>
                  </label>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '0.2rem',
                        }}
                      >
                        <Star
                          size={26}
                          fill={star <= rating ? '#FFC400' : 'transparent'}
                          color={star <= rating ? '#FFC400' : '#555555'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Your Review <span className="required-star">*</span>
                  </label>
                  <textarea
                    rows={4}
                    className="form-control"
                    placeholder="Share highlights from your Sri Lankan tour, guide, hotels, or destinations..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Optional Profile Photo</label>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      padding: '0.7rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px dashed rgba(255, 196, 0, 0.4)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Camera size={17} color="#FFC400" />
                    <span>{profileImage ? profileImage.name : 'Choose JPG, PNG, or WebP photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setProfileImage(e.target.files?.[0] || null)}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>

                {error && <p className="form-error">{error}</p>}

                <button type="submit" disabled={submitting} className="btn btn-gold" style={{ marginTop: '0.35rem' }}>
                  {submitting ? 'Submitting Review...' : 'Submit Review'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
