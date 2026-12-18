import React, { useState } from 'react';
import { PhoneCall } from 'lucide-react';

export function FinashoreLogo({
  compact = false,
  className = '',
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 shrink-0 rounded-lg shadow-xs"
      >
        <defs>
          <linearGradient id="fn-logo-bg" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B2A6B" />
            <stop offset="55%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#fn-logo-bg)" />
        <path
          d="M20 28C20 20.268 26.268 14 34 14C41.732 14 48 20.268 48 28V33"
          stroke="#FFFFFF"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <rect x="44" y="28" width="6" height="11" rx="3" fill="#FFFFFF" />
        <path
          d="M23 26H39C40.1046 26 41 26.8954 41 28C41 29.1046 40.1046 30 39 30H27V35H36C37.1046 35 38 35.8954 38 37C38 38.1046 37.1046 39 36 39H27V47C27 48.1046 26.1046 49 25 49H24C22.8954 49 22 48.1046 22 47V27C22 26.4477 22.4477 26 23 26Z"
          fill="#FFFFFF"
        />
        <circle cx="44" cy="45" r="3.5" fill="#FDE68A" />
      </svg>
      {!compact && (
        <span className="font-display text-xl font-bold tracking-tight text-slate-900">
          Finashore
        </span>
      )}
    </span>
  );
}

export function VerifiedBadge({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`inline-block shrink-0 ${className}`}
      aria-label="Compte officiel vérifié"
      role="img"
    >
      <circle cx="12" cy="12" r="10" fill="#0284C7" />
      <path
        d="M8.5 12.2L10.8 14.5L15.8 9.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0B2A6B] to-[#0284C7] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <PhoneCall className="w-8 h-8 mb-2 opacity-80" aria-hidden="true" />
        <p className="font-display text-sm font-semibold max-w-[20ch]">
          {fallbackTitle || 'Finashore Casablanca'}
        </p>
        <p className="text-xs text-sky-100 mt-1">Sidi Maarouf</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
