import { Globe2 } from 'lucide-react';
import { company } from '../data/products.js';
import '../styles/logo.css';

/**
 * Reusable ARMA EXIM wordmark used in the navbar and footer.
 * `variant` switches between the transparent (over hero) and solid themes.
 *
 * TO USE THE SUPPLIED COMPANY LOGO:
 * Save the logo file as `public/images/logo.png`, then replace the
 * <span className="logo__mark">…</span> block below with:
 *   <img className="logo__mark" src="/images/logo.png" alt="ARMA EXIM" />
 */
export default function Logo({ variant = 'light', onClick }) {
  return (
    <a href="#home" className={`logo logo--${variant}`} onClick={onClick} aria-label="ARMA EXIM — home">
      <span className="logo__mark" aria-hidden="true">
        <Globe2 size={22} strokeWidth={1.7} />
      </span>
      <span className="logo__text">
        <span className="logo__name">{company.name}</span>
        <span className="logo__tagline">{company.tagline}</span>
      </span>
    </a>
  );
}
