const PATHS = {
  arrow: <><path d="M4 12h15M13 6l6 6-6 6" /></>,
  check: <><path d="M4 12.5l5 5L20 6.5" /></>,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.4 3.8 5.2 3.8 8.5s-1.3 6.1-3.8 8.5c-2.5-2.4-3.8-5.2-3.8-8.5S9.5 5.9 12 3.5z" /></>,
  truck: <><path d="M2.5 6h11v10h-11zM13.5 10h4l3 3v3h-7" /><circle cx="6.5" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
  inventory: <><rect x="5.5" y="4" width="13" height="17" rx="2" /><path d="M9 4.5V3h6v1.5M9 10h6M9 13.5h6M9 17h4" /></>,
  warehouse: <><path d="M3.5 20.5v-9L12 5l8.5 6.5v9" /><path d="M3.5 20.5h17M8.5 20.5v-5h7v5M8.5 17.8h7M8.5 20.5v-2.7" /></>,
  shield: <><path d="M12 3l7 2.5V11c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V5.5L12 3z" /><path d="M9 12l2.2 2.2L15.5 10" /></>,
  gem: <><path d="M7 4h10l3 5-8 11L4 9l3-5z" /><path d="M4 9h16M9.5 9L12 20l2.5-11L12 4l-2.5 5z" /></>,
  trust: <><circle cx="9" cy="9" r="3.2" /><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" /><path d="M16 8.6a3.2 3.2 0 0 1 0 5.8M17.5 15.2c1.7.6 2.7 2 3 4" /></>,
  customer: <><circle cx="10.5" cy="8.5" r="3.5" /><path d="M4 20c.7-3.6 3.3-5.5 6.5-5.5 1.2 0 2.3.3 3.3.8" /><path d="M15.5 18.5l2 2 4-4.2" /></>,
  gear: <><circle cx="12" cy="12" r="3.2" /><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" /></>,
  growth: <><path d="M4 19.5h16M5 15.5l4.5-4.5 3.5 3.5L18.5 9" /><path d="M14.5 9H19v4.5" /></>,
  leaf: <><path d="M5 19C5 10 11 4.5 20 4.5c0 9-5.5 15-14.5 15" /><path d="M5 19c1-5 4-8.5 9-10.5" /></>,
  pepper: <><circle cx="9" cy="9" r="3" /><circle cx="15" cy="8" r="2.6" /><circle cx="12" cy="14" r="3" /><circle cx="7" cy="15.5" r="2.4" /><circle cx="16" cy="15" r="2.4" /><path d="M12 5.5C12 4 13 3 14.5 2.8" /></>,
  ginger: <><path d="M7 15.5c-2 .3-3.5-1-3.2-2.8.3-1.6 2-2.5 3.7-2.2.5-2 2.3-3.4 4.4-3.2 1-.9 2.6-.8 3.6.2 1.6-.5 3.4.4 3.8 2 .3 1.3-.4 2.6-1.6 3.1.8 1.6.1 3.5-1.6 4.1-1.4.5-2.9-.1-3.6-1.3-1.8.7-3.9.3-5-.9z" /></>,
  cashew: <><path d="M15.5 4.2c3.1 1.2 4.9 4.2 4.3 7.3-.7 3.6-3.9 6.2-7.6 6.2-2.9 0-5.2-1.8-5.8-4.2-.5-2 .3-4 1.8-5.2 1.2-.9 2.8-1 4-.2.9.6 1.4 1.6 1.3 2.6-.1.8-.8 1.4-1.6 1.3" /></>,
  coconut: <><path d="M4 11a8 8 0 0 0 16 0z" /><ellipse cx="12" cy="11" rx="8" ry="3" /><path d="M12 8c0-2 .8-3.5 2.2-4.5" /></>,
  turmeric: <><path d="M4 19a8 8 0 0 1 16 0z" /><path d="M9 11c.5-2 1.7-3 3-3s2.5 1 3 3" /><circle cx="12" cy="6" r=".6" fill="currentColor" /></>,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  bag: <><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></>,
  shirt: <><path d="M8.5 4.5L4 7l1.8 3.4 2.2-1.2V20h8V9.2l2.2 1.2L20 7l-4.5-2.5a3.5 3.5 0 0 1-7 0z" /></>,
  ship: <><path d="M3.5 14.5h17l-2 4h-13l-2-4zM6 14.5v-3h12v3M9 11.5V8h6v3.5" /><path d="M2.5 21c2 1.2 4 1.2 6 0s4-1.2 6 0 4 1.2 6 0" /></>,
  box: <><path d="M3.5 7.5L12 3.5l8.5 4v9L12 20.5l-8.5-4v-9z" /><path d="M3.5 7.5L12 11.5l8.5-4M12 11.5v9" /></>,
  pin: <><path d="M12 21s6.5-5.3 6.5-10.3A6.5 6.5 0 0 0 12 4a6.5 6.5 0 0 0-6.5 6.7C5.5 15.7 12 21 12 21z" /><circle cx="12" cy="10.5" r="2.3" /></>,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3.5 7L12 13l8.5-6" /></>,
  phone: <><path d="M5 4h4l1.5 4.5L8 10a12.5 12.5 0 0 0 6 6l1.5-2.5L20 15v4a1.8 1.8 0 0 1-2 1.8C10 20.4 3.6 14 3.2 6A1.8 1.8 0 0 1 5 4z" /></>,
  sparkle: <><path d="M12 3l1.8 5.7L19.5 10l-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.3L12 3z" /><path d="M18.5 15l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z" /></>,
};

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] || PATHS.globe}
    </svg>
  );
}
