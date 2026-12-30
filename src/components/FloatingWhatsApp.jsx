import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/94770121900?text=Hello%20Serene%20Srilanka%20Tours%2C%20I%20would%20like%20to%20plan%20a%20Sri%20Lanka%20tour."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Serene Srilanka Tours on WhatsApp"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.96 }}
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        zIndex: 900,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.6rem',
        padding: '0.85rem 1.25rem',
        borderRadius: '999px',
        background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
        color: '#FFFFFF',
        fontWeight: 600,
        fontSize: '0.88rem',
        boxShadow: '0 10px 30px rgba(37, 211, 102, 0.35), 0 0 0 2px rgba(255, 196, 0, 0.45)',
      }}
    >
      <MessageCircle size={20} />
      <span className="whatsapp-label">WhatsApp Us</span>
      <style>{`
        @media (max-width: 520px) {
          .whatsapp-label {
            display: none;
          }
        }
      `}</style>
    </motion.a>
  );
}
