import { assetUrl } from '../utils/assets';

export default function BrandLogo({
  size = 42,
  showText = true,
  variant = 'white',
  logoUrl = '/logo-white.png',
  companyName = 'Serene Srilanka Tours',
  location = 'Moragalla, Sri Lanka',
}) {
  const isDefaultLogo =
    !logoUrl ||
    logoUrl === '/logo.svg' ||
    logoUrl === '/logo.png' ||
    logoUrl === '/logo-white.png' ||
    logoUrl === '/logo-black.png';

  const resolvedSrc = assetUrl(
    isDefaultLogo
      ? variant === 'black'
        ? '/logo-black.png'
        : '/logo-white.png'
      : logoUrl
  );

  const cityLabel = location ? location.split(',')[0].trim().toUpperCase() : 'MORAGALLA';

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: showText ? 'flex-start' : 'center',
        justifyContent: 'center',
        gap: '0.28rem',
        userSelect: 'none',
      }}
    >
      <img
        src={resolvedSrc}
        alt={companyName}
        style={{
          height: `${size}px`,
          width: 'auto',
          maxWidth: '100%',
          objectFit: 'contain',
          display: 'block',
          filter:
            variant === 'white'
              ? 'drop-shadow(0 0 12px rgba(255, 196, 0, 0.22))'
              : 'none',
        }}
      />

      {showText && (
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.62rem',
            fontWeight: 600,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: variant === 'black' ? '#171717' : 'var(--gold)',
            paddingLeft: '2px',
            lineHeight: 1,
          }}
        >
          TOURS &bull; {cityLabel}
        </span>
      )}
    </div>
  );
}
