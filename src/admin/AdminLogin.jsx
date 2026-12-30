import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Lock, LogIn, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/BrandLogo';
import SeoHead from '../components/SeoHead';

export default function AdminLogin() {
  const { admin, checking, login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (checking) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#080808' }}>
        <p style={{ color: 'var(--gold)' }}>Verifying session...</p>
      </div>
    );
  }

  if (admin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username.trim(), password);
    } catch (err) {
      setError(err.message || 'Invalid administrator credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        background: 'radial-gradient(circle at top, #1f1704 0%, #080808 60%)',
      }}
    >
      <SeoHead title="Admin Login | Serene Srilanka Tours" noIndex />
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'var(--dark-grey)',
          border: '1px solid var(--gold-border-strong)',
          borderRadius: 'var(--radius-xl)',
          padding: '2.5rem 2.25rem',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', marginBottom: '1.1rem' }}>
            <BrandLogo size={48} showText={false} />
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '0.35rem' }}>
            Admin <span style={{ color: 'var(--gold)' }}>Portal</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Serene Srilanka Tours Management Console
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div className="form-group">
            <label htmlFor="adminUser" className="form-label">
              Username
            </label>
            <div style={{ position: 'relative' }}>
              <User
                size={17}
                color="#FFC400"
                style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                id="adminUser"
                type="text"
                className="form-control"
                style={{ paddingLeft: '2.7rem' }}
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="adminPass" className="form-label">
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={17}
                color="#FFC400"
                style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                id="adminPass"
                type="password"
                className="form-control"
                style={{ paddingLeft: '2.7rem' }}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              style={{
                background: 'rgba(255, 90, 90, 0.1)',
                border: '1px solid rgba(255, 90, 90, 0.35)',
                color: 'var(--danger)',
                padding: '0.65rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.84rem',
              }}
            >
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn btn-gold" style={{ marginTop: '0.4rem' }}>
            <LogIn size={17} /> {loading ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div
          style={{
            marginTop: '1.65rem',
            paddingTop: '1.15rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.45rem',
            fontSize: '0.78rem',
            color: 'var(--text-subtle)',
          }}
        >
          <ShieldCheck size={14} color="#FFC400" />
          Protected Server-Side Session Authentication
        </div>
      </div>
    </div>
  );
}
