import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function NotFound() {
  return (
    <div className="section container" style={{ paddingTop: '10rem', paddingBottom: '6rem', textAlign: 'center' }}>
      <SeoHead title="Page Not Found | Serene Srilanka Tours" noIndex />
      <Compass size={56} color="#FFC400" style={{ margin: '0 auto 1.25rem' }} />
      <h1 className="section-heading">404 – Destination Not Found</h1>
      <p style={{ color: 'var(--text-muted)', margin: '1rem auto 2rem', maxWidth: '500px' }}>
        The page you’re looking for seems off the beaten trail. Let us guide you back to Sri Lanka’s finest experiences.
      </p>
      <Link to="/" className="btn btn-gold">
        Return Home
      </Link>
    </div>
  );
}
