import React from 'react';

export function BrandMark({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="brand-mark-svg"
    >
      <rect width="64" height="64" rx="14" fill="var(--primary)" />
      <path
        d="M18 11l3 9M32 8v9M46 11l-3 9"
        stroke="var(--amber)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <rect x="13" y="29" width="16" height="12" rx="3.2" fill="#fbf9f2" stroke="#182230" strokeWidth="2.6" />
      <rect x="35" y="29" width="16" height="12" rx="3.2" fill="#fbf9f2" stroke="#182230" strokeWidth="2.6" />
      <path d="M29 34.5h6" stroke="#182230" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M24 49c3.5 3 12.5 3 16 0" stroke="var(--amber)" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

const PATHS = {
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" />
    </>
  ),
  layers: (
    <>
      <polygon points="12,3 21,8 12,13 3,8" />
      <polyline points="3,12.5 12,17.5 21,12.5" />
      <polyline points="3,17 12,22 21,17" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6L12 3z" />
      <polyline points="9,12 11.2,14.2 15.5,9.8" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" />
    </>
  ),
  flame: (
    <>
      <path d="M12 3c2 3.2 5.5 5.6 5.5 10a5.5 5.5 0 11-11 0c0-2.5 1.2-4.6 2.8-6.4 0 2 1.2 3 2.7 3.4-.5-2.3-.7-4.5 0-7z" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 016.5 3H20v17H6.5A2.5 2.5 0 004 22V5.5z" />
      <path d="M4 18.5A2.5 2.5 0 016.5 16H20" />
    </>
  ),
  map: (
    <>
      <polygon points="3,6 9,3 15,6 21,3 21,18 15,21 9,18 3,21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </>
  ),
  wrench: (
    <>
      <path d="M14.7 6.3a4.5 4.5 0 00-5.8 5.8L4 17l3 3 4.9-4.9a4.5 4.5 0 005.8-5.8l-2.5 2.5-2.1-.6-.6-2.1 2.2-2.8z" />
    </>
  ),
};

export function AtelierIcon({ name = 'spark', size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="atelier-icon"
    >
      {PATHS[name] || PATHS.spark}
    </svg>
  );
}

export const PART_ICONS = {
  align: 'compass',
  deliver: 'layers',
  quality: 'shield',
  meta: 'spark',
};
