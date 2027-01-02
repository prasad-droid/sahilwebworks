import React from 'react';

/* Minimal line icons (stroke style), aria-hidden. */

const PATHS = {
  retail: (
    <>
      <path d="M4 7l1.2-3h13.6L20 7" />
      <path d="M4 7h16v2a2.7 2.7 0 0 1-5.3 0A2.7 2.7 0 0 1 9.4 9 2.7 2.7 0 0 1 4 9V7Z" />
      <path d="M5.5 12.5V20h13v-7.5" />
      <path d="M9.5 20v-4.5h5V20" />
    </>
  ),
  factory: (
    <>
      <path d="M4 20V9l5.5 3.5V9L15 12.5V6h2v14" />
      <path d="M2.5 20h19" />
      <path d="M8 16.5h.01M12 16.5h.01M16 16.5h.01" />
    </>
  ),
  ready: (
    <>
      <path d="M4 17h16" />
      <path d="M5 17a7 7 0 0 1 14 0" />
      <path d="M12 10V7.5" />
      <path d="M9.5 7.5c0-1.2 1.1-1.8 1.1-2.8M14 7.5c0-1.2 1.1-1.8 1.1-2.8M11.8 7.5c0-.9.8-1.4.8-2.3" />
      <path d="M3 20h18" />
    </>
  ),
  pharma: (
    <>
      <path d="M10 3h4M10.5 3v5.2L5.8 16a3 3 0 0 0 2.7 4.5h7a3 3 0 0 0 2.7-4.5l-4.7-7.8V3" />
      <path d="M7.5 14h9" />
    </>
  ),
  wholesale: (
    <>
      <rect x="3.5" y="8" width="17" height="12" rx="1" />
      <path d="M3.5 12h17M12 8v12M9 8V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V8" />
    </>
  ),
  bulk: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </>
  ),
  spice: (
    <>
      <path d="M12 21c-4 0-7-2.8-7-6.5 0-2 .9-4 2.5-6C9 6.2 10.3 4 12 3c1.7 1 3 3.2 4.5 5.5C18.1 10.5 19 12.5 19 14.5c0 3.7-3 6.5-7 6.5Z" />
      <path d="M12 21v-8" />
    </>
  ),
  dehydrated: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4M6 6l2.8 2.8M15.2 15.2 18 18M18 6l-2.8 2.8M8.8 15.2 6 18" />
    </>
  ),
  traditional: (
    <>
      <path d="M12 20.5c-4.5-2.6-7-6-7-9.5a7 7 0 0 1 14 0c0 3.5-2.5 6.9-7 9.5Z" />
      <path d="M12 20.5V11M12 11c-.5-2.5-2-4.2-4.3-5M12 11c.5-2.5 2-4.2 4.3-5" />
    </>
  ),
  export: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5s1.2-6.2 3.6-8.5Z" />
    </>
  ),
  coordination: (
    <>
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.3 0-2.6-.3-3.7-.8L3 20l.8-5.8A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.5 10.5h7M8.5 13.5h4.5" />
    </>
  ),
  requirement: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20.5 20.5 16 16" />
      <path d="M11 8.2v3l2 1.6" />
    </>
  ),
  consistency: (
    <>
      <path d="M4 12h4l2.5-6 3 12L16 12h4" />
    </>
  ),
  sourcing: (
    <>
      <path d="M12 21s-7-5.1-7-10.5A7 7 0 0 1 19 10.5C19 15.9 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.8" />
    </>
  ),
  standards: (
    <>
      <path d="M12 3l7 2.8v5.4c0 4.6-3 7.9-7 9.3-4-1.4-7-4.7-7-9.3V5.8L12 3Z" />
      <path d="M9 11.8l2.2 2.2L15.4 9.8" />
    </>
  ),
  handling: (
    <>
      <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z" />
      <path d="M4 8.5 12 13l8-4.5M12 13v7" />
    </>
  ),
  trust: (
    <>
      <path d="M12 20.5s-7.5-4.4-7.5-9.8A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7.5 2.7c0 5.4-7.5 9.8-7.5 9.8Z" />
    </>
  ),
  portfolio: (
    <>
      <rect x="3.5" y="4" width="7" height="7" rx="1" />
      <rect x="13.5" y="4" width="7" height="7" rx="1" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
    </>
  ),
  quality: (
    <>
      <circle cx="12" cy="10" r="6" />
      <path d="M12 7.5l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1L9 9.7l2.1-.3L12 7.5Z" />
      <path d="M9 15.3 7.5 21l4.5-2.5L16.5 21 15 15.3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5s1.2-6.2 3.6-8.5Z" />
    </>
  ),
  communication: (
    <>
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.3 0-2.6-.3-3.7-.8L3 20l.8-5.8A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.5 10.5h7M8.5 13.5h4.5" />
    </>
  ),
  phone: (
    <path d="M5 4h4l1.5 4.5L8 10a12.5 12.5 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 6.2 2 2 0 0 1 5 4Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-5.1-7-10.5A7 7 0 0 1 19 10.5C19 15.9 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.8" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z" />
      <g transform="translate(7.4 7.4) scale(0.38)">
        <path d="M5 4h4l1.5 4.5L8 10a12.5 12.5 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 6.2 2 2 0 0 1 5 4Z" />
      </g>
    </>
  ),
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  check: <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />,
  doc: (
    <>
      <path d="M6.5 3.5h8L19 8v12.5H6.5v-17Z" />
      <path d="M14.5 3.5V8H19M9.5 13h5M9.5 16h5" />
    </>
  ),
};

export default function Icon({ name, size = 26, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] || PATHS.spice}
    </svg>
  );
}
