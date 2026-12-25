import React, { useId } from 'react';

export default function BrandLogo({ className = 'w-9 h-9 sm:w-10 sm:h-10' }) {
  const uid = useId().replace(/:/g, '');
  const strokeGradId = `brand-stroke-${uid}`;
  const glyphGradId = `brand-glyph-${uid}`;
  const bgGradId = `brand-bg-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgGradId} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#060b18" />
        </linearGradient>
        <linearGradient id={strokeGradId} x1="4" y1="3" x2="36" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="52%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id={glyphGradId} x1="10" y1="13" x2="30" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="55%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>

      {/* Filled geometric hexagon */}
      <path
        d="M20 2.8 L34.8 11.4 L34.8 28.6 L20 37.2 L5.2 28.6 L5.2 11.4 Z"
        fill={`url(#${bgGradId})`}
      />

      {/* Open gradient hexagon stroke with circuit notch */}
      <path
        d="M27.4 7.1 L20 2.8 L5.2 11.4 L5.2 28.6 L20 37.2 L34.8 28.6 L34.8 11.4"
        stroke={`url(#${strokeGradId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle accent node in the opening */}
      <circle cx="31.5" cy="9.5" r="2.0" fill="#22d3ee" />

      {/* Geometric BS monogram (vector paths for crisp cross-platform rendering) */}
      <path
        d="M10.8 13.8 H15.1 C16.7 13.8 17.6 14.8 17.6 16.4 C17.6 18.0 16.7 19.2 15.1 19.2 H10.8 M10.8 19.2 H15.6 C17.4 19.2 18.3 20.5 18.3 22.8 C18.3 25.0 17.3 26.2 15.5 26.2 H10.8 V13.8"
        stroke={`url(#${glyphGradId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.8 15.8 C28.8 14.5 27.3 13.8 25.4 13.8 C23.5 13.8 22.1 14.9 22.1 16.6 C22.1 18.3 23.4 19.1 25.4 19.6 C27.4 20.1 29.0 21.0 29.0 23.0 C29.0 25.0 27.5 26.2 25.4 26.2 C23.4 26.2 22.0 25.5 22.0 24.1"
        stroke={`url(#${glyphGradId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

