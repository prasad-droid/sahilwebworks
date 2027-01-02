/**
 * Lightweight stroke icons (feather-style) used across sections.
 * All icons are decorative by default (aria-hidden).
 */
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function Svg({ size = 24, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...base}
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p) => (
  <Svg {...p}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </Svg>
);

export const ArrowUpRight = (p) => (
  <Svg {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Svg>
);

export const MenuIcon = (p) => (
  <Svg {...p}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </Svg>
);

export const CloseIcon = (p) => (
  <Svg {...p}>
    <path d="m6 6 12 12" />
    <path d="M18 6 6 18" />
  </Svg>
);

export const GlobeIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
  </Svg>
);

export const StoreIcon = (p) => (
  <Svg {...p}>
    <path d="M4 9.5 5.6 5h12.8L20 9.5" />
    <path d="M4 9.5a2.4 2.4 0 0 0 4 1.8 2.4 2.4 0 0 0 4 0 2.4 2.4 0 0 0 4 0 2.4 2.4 0 0 0 4-1.8" />
    <path d="M5.5 12.2V19h13v-6.8" />
    <path d="M10 19v-4.2h4V19" />
  </Svg>
);

export const MarketIcon = (p) => (
  <Svg {...p}>
    <path d="M4 6h16l-1.2 12.2a1.6 1.6 0 0 1-1.6 1.4H6.8a1.6 1.6 0 0 1-1.6-1.4Z" />
    <path d="M9 9V6a3 3 0 0 1 6 0v3" />
  </Svg>
);

export const PackageIcon = (p) => (
  <Svg {...p}>
    <path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2Z" />
    <path d="m4.3 7.3 7.7 4 7.7-4" />
    <path d="M12 11.3V21" />
  </Svg>
);

export const ChannelsIcon = (p) => (
  <Svg {...p}>
    <circle cx="6" cy="6" r="2.6" />
    <circle cx="18" cy="7.5" r="2.6" />
    <circle cx="12" cy="18" r="2.6" />
    <path d="m7.6 8.1 3 7.6" />
    <path d="m16.6 9.6-3.2 6.2" />
    <path d="M8.5 6.3h7" />
  </Svg>
);

export const HandshakeIcon = (p) => (
  <Svg {...p}>
    <path d="M8.4 12.6 11 15.2a1.6 1.6 0 0 0 2.3 0l.4-.4" />
    <path d="M3 8.5 6.5 6h4L12 7.8" />
    <path d="m3 8.5 4.4 6.2a2 2 0 0 0 3 .3l.9-1" />
    <path d="M21 8.5 17.5 6h-3" />
    <path d="m21 8.5-4.8 6.6a2 2 0 0 1-3 .2" />
    <path d="M16 16.5c.9.9 2 1.4 3.2 1.4H21" />
  </Svg>
);

export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path d="M6.6 4h2.1l1.5 3.7-2 1.4a12.4 12.4 0 0 0 5.7 5.7l1.4-2 3.7 1.5v2.1a2 2 0 0 1-2.2 2A15.6 15.6 0 0 1 4.6 6.2 2 2 0 0 1 6.6 4Z" />
  </Svg>
);

export const MailIcon = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4.5 7 7.5 5.4L19.5 7" />
  </Svg>
);

export const CheckIcon = (p) => (
  <Svg {...p}>
    <path d="m5 12.8 4.4 4.4L19 7.6" />
  </Svg>
);

export const WhatsAppIcon = ({ size = 24, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35ZM12.05 21.8h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 9.88 9.9c0 5.45-4.44 9.89-9.89 9.89Zm8.41-18.3A11.8 11.8 0 0 0 12.04 0C5.5 0 .16 5.33.16 11.88c0 2.1.55 4.14 1.6 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.44h.01c6.54 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.16-3.47-8.42Z" />
  </svg>
);

export const SparkIcon = (p) => (
  <Svg {...p}>
    <path d="M12 4.5c.7 3.4 2.6 5.3 6 6-3.4.7-5.3 2.6-6 6-.7-3.4-2.6-5.3-6-6 3.4-.7 5.3-2.6 6-6Z" />
  </Svg>
);
