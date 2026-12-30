import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: '1rem' }}>
      <ol
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.45rem',
          listStyle: 'none',
          fontSize: '0.84rem',
          color: 'var(--text-muted)',
        }}
      >
        <li>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--gold)',
            }}
          >
            <Home size={14} /> Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li
              key={item.label}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
            >
              <ChevronRight size={14} color="#666" />
              {isLast || !item.to ? (
                <span aria-current="page" style={{ color: '#FFFFFF', fontWeight: 500 }}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} style={{ color: 'var(--text-muted)' }}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
