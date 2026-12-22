'use client';

export function MotifArtwork({ motif = 'necklace', size = 64, stroke = '#7A5B32' }) {
  switch (motif) {
    case 'ring':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="36" r="16" stroke={stroke} strokeWidth="2.2" />
          <circle cx="32" cy="36" r="12" stroke={stroke} strokeWidth="1" strokeDasharray="2 3" opacity="0.55" />
          <path d="M25 20L32 12L39 20L32 25L25 20Z" stroke={stroke} strokeWidth="2" fill="rgba(184,138,68,0.18)" />
        </svg>
      );
    case 'bag':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M22 25V20C22 14.5 26.5 10 32 10C37.5 10 42 14.5 42 20V25" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="14" y="25" width="36" height="27" rx="6" stroke={stroke} strokeWidth="2.2" fill="rgba(184,138,68,0.12)" />
          <path d="M14 34H50" stroke={stroke} strokeWidth="1.5" opacity="0.6" />
          <circle cx="32" cy="34" r="3" fill={stroke} />
        </svg>
      );
    case 'jhumka':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="14" r="5" stroke={stroke} strokeWidth="2" fill="rgba(184,138,68,0.16)" />
          <path d="M32 19V25" stroke={stroke} strokeWidth="2" />
          <path d="M20 42C20 32.6 25.4 25 32 25C38.6 25 44 32.6 44 42H20Z" stroke={stroke} strokeWidth="2.2" fill="rgba(184,138,68,0.15)" />
          <circle cx="23" cy="47" r="2" fill={stroke} />
          <circle cx="29" cy="49" r="2" fill={stroke} />
          <circle cx="35" cy="49" r="2" fill={stroke} />
          <circle cx="41" cy="47" r="2" fill={stroke} />
        </svg>
      );
    case 'hoops':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="26" cy="34" r="14" stroke={stroke} strokeWidth="2.3" />
          <circle cx="38" cy="30" r="14" stroke={stroke} strokeWidth="2.3" opacity="0.7" />
          <circle cx="26" cy="48" r="3.5" fill="rgba(184,138,68,0.35)" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'cuff':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M18 42C13.5 38 13.5 26 18 22C24 16 40 16 46 22C50.5 26 50.5 38 46 42" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M22 39C18.5 36 18.5 28 22 25C26.5 21 37.5 21 42 25C45.5 28 45.5 36 42 39" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'star':
    case 'sparkle':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M32 10L36.8 27.2L54 32L36.8 36.8L32 54L27.2 36.8L10 32L27.2 27.2L32 10Z" stroke={stroke} strokeWidth="2.2" fill="rgba(184,138,68,0.16)" />
          <circle cx="48" cy="16" r="2.5" fill={stroke} opacity="0.7" />
        </svg>
      );
    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M32 50C32 50 14 39 14 25.5C14 19.5 18.5 15 24 15C27.5 15 30.4 16.9 32 19.6C33.6 16.9 36.5 15 40 15C45.5 15 50 19.5 50 25.5C50 39 32 50 32 50Z"
            stroke={stroke}
            strokeWidth="2.2"
            fill="rgba(184,138,68,0.16)"
          />
        </svg>
      );
    case 'necklace':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M14 16C16 32 23 41 32 41C41 41 48 32 50 16" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 16C22 27 26.5 33 32 33C37.5 33 42 27 44 16" stroke={stroke} strokeWidth="1.4" opacity="0.6" strokeLinecap="round" />
          <circle cx="32" cy="47" r="5.5" stroke={stroke} strokeWidth="2" fill="rgba(184,138,68,0.22)" />
        </svg>
      );
  }
}

export function TrustIcon({ icon }) {
  switch (icon) {
    case 'truck':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 3h15v13H1z" />
          <path d="M16 8h4l3 3v5h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      );
    case 'cash':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case 'gem':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h12l4 6-10 12L2 9z" />
          <path d="M2 9h20M12 21L8 9l4-6 4 6-4 12" />
        </svg>
      );
    case 'shield':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'return':
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      );
  }
}
