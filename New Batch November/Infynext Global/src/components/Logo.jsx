import '../styles/Logo.css';

/**
 * Brand logo. The mark is kept inline so it stays crisp at every size and
 * inherits the current colour scheme. To use the official client logo, replace
 * the contents of this component with an <img> pointing at the supplied file.
 */
export default function Logo({ variant = 'dark', showText = true, size = 'md' }) {
  return (
    <span className={`logo logo--${variant} logo--${size}`}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" focusable="false">
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6f9c7e" />
              <stop offset="1" stopColor="#33604a" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="19" fill="url(#logoGrad)" />
          {/* infinity mark */}
          <path
            d="M20.5 32c0-4.6 3-7.7 6.7-7.7 3.9 0 6 2.6 8.3 5.9 2.3 3.3 4.4 5.9 8.3 5.9 3.7 0 6.7-3.1 6.7-7.7s-3-7.7-6.7-7.7c-3.9 0-6 2.6-8.3 5.9-2.3 3.3-4.4 5.9-8.3 5.9-3.7 0-6.7-3.1-6.7-7.7Z"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
            transform="translate(-3 0)"
          />
          {/* cat ears on the right loop */}
          <path d="M47.5 20.5l1.6-6.4 5 4.2z" fill="#ffffff" />
          <path d="M56 21.6l4.6-4.6.6 6.4z" fill="#ffffff" />
        </svg>
      </span>

      {showText && (
        <span className="logo__text">
          <span className="logo__name">Infynext</span>
          <span className="logo__sub">Global Solutions</span>
        </span>
      )}
    </span>
  );
}
