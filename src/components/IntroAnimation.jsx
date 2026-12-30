import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const SESSION_KEY = 'serene_intro_seen_v1';

export default function IntroAnimation({ tagline = 'Discover the Beauty of Sri Lanka', logoUrl = '/logo.svg' }) {
  const [visible, setVisible] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      return sessionStorage.getItem(SESSION_KEY) !== 'true';
    } catch {
      return false;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // ignore storage failure
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(dismiss, 2700);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Welcome intro animation"
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'radial-gradient(circle at 50% 45%, #1c1604 0%, #080808 65%, #040404 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            overflow: 'hidden',
          }}
        >
          {/* Ambient golden pulse rings */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [0.85, 1.15, 1.05], opacity: [0, 0.55, 0.3] }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              width: 'min(460px, 85vw)',
              height: 'min(460px, 85vw)',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(255, 196, 0, 0.25) 0%, rgba(255, 196, 0, 0.05) 45%, transparent 72%)',
              pointerEvents: 'none',
            }}
          />

          <motion.div
            initial={{ scale: 0.72, opacity: 0, filter: 'blur(10px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1.35rem',
            }}
          >
            {/* Glowing ring around logo */}
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 25px rgba(255, 196, 0, 0.25)',
                  '0 0 65px rgba(255, 196, 0, 0.65)',
                  '0 0 35px rgba(255, 196, 0, 0.35)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                padding: 'clamp(1rem, 3vw, 1.85rem) clamp(1.25rem, 4vw, 2.75rem)',
                borderRadius: '28px',
                border: '1px solid rgba(255, 196, 0, 0.5)',
                background: 'rgba(10, 10, 10, 0.9)',
                maxWidth: '90vw',
              }}
            >
              <BrandLogo size={64} showText={false} logoUrl={logoUrl} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              style={{ maxWidth: '92vw' }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.74rem, 2vw, 1.05rem)',
                  fontWeight: 700,
                  letterSpacing: 'clamp(0.14em, 1.8vw, 0.32em)',
                  color: '#FFFFFF',
                }}
              >
                TOURS &bull; <span style={{ color: 'var(--gold)' }}>MORAGALLA, SRI LANKA</span>
              </p>
              <div
                style={{
                  height: '1.5px',
                  width: '120px',
                  margin: '0.75rem auto',
                  background:
                    'linear-gradient(90deg, transparent, #FFC400, transparent)',
                }}
              />
              <p
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.76rem, 1.8vw, 1.05rem)',
                  letterSpacing: 'clamp(0.12em, 1.5vw, 0.22em)',
                  textTransform: 'uppercase',
                  color: 'var(--gold-light)',
                  fontWeight: 500,
                }}
              >
                <Sparkles size={15} color="#FFC400" />
                {tagline}
              </p>
            </motion.div>
          </motion.div>

          {/* Skip Intro button */}
          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="btn btn-outline-gold btn-sm"
            style={{
              position: 'absolute',
              bottom: '1.5rem',
              right: '1.5rem',
              backdropFilter: 'blur(8px)',
            }}
          >
            Skip Intro <X size={15} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
