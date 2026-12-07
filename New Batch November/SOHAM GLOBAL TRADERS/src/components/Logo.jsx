export default function Logo({ light = false }) {
  const className = `logo${light ? ' logo--light' : ''}`;

  return (
    <a className={className} href="#home" aria-label="Soham Global Traders — back to home">
      <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <rect width="48" height="48" rx="13" fill={light ? '#e8ddc9' : '#294c3b'} />
        <path
          d="M15.2 21h17.6l-2.1 17.3a3.7 3.7 0 0 1-3.7 3.4H20.6a3.7 3.7 0 0 1-3.7-3.4L15.2 21z"
          fill={light ? '#294c3b' : '#e8ddc9'}
        />
        <path
          d="M19.4 21v-3.6a5.6 5.6 0 0 1 11.2 0V21"
          fill="none"
          stroke={light ? '#294c3b' : '#e8ddc9'}
          strokeWidth="2.7"
          strokeLinecap="round"
        />
      </svg>
      <span className="logo-text">
        <span className="logo-name">Soham Global Traders</span>
        <span className="logo-tag">Cotton Handbags &amp; Shopping Bags</span>
      </span>
    </a>
  );
}
