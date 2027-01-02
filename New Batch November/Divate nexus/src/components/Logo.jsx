import { useState } from "react";
import { LOGO_DRIVE_URL } from "../data/site.js";

/**
 * Supplied Drive logo with a branded fallback mark.
 * Shows the fallback until/unless the Drive image actually loads,
 * so the header never shows a broken image or distorted logo.
 */
export default function Logo({ dark = false }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <a className="brand" href="#home" aria-label="DIVATE NEXUS — Home">
      <img
        className={`brand-logo-img${loaded ? " is-loaded" : ""}`}
        src={LOGO_DRIVE_URL}
        alt={loaded ? "DIVATE NEXUS logo" : ""}
        aria-hidden={!loaded}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
      />
      {!loaded && (
        <span className="brand-fallback">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="40" height="40">
              <path
                d="M32 6c8 10.3 13.8 18.5 13.8 27.4a13.8 13.8 0 1 1-27.6 0C18.2 24.5 24 16.3 32 6z"
                fill="#C58A32"
              />
              <path
                d="M32 24c3.8 4.9 6.4 8.7 6.4 12.9a6.4 6.4 0 1 1-12.8 0C25.6 32.7 28.2 28.9 32 24z"
                fill="#FAF5E9"
              />
            </svg>
          </span>
          <span className={`brand-text${dark ? " brand-text--light" : ""}`}>
            <span className="brand-name">DIVATE NEXUS</span>
            <span className="brand-tagline">Quality Beyond Borders</span>
          </span>
        </span>
      )}
    </a>
  );
}
