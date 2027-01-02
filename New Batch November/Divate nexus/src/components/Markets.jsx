import Reveal from "./Reveal.jsx";
import { IconGlobe, IconPin } from "./Icons.jsx";

const MARKETS = [
  { label: "African Countries", primary: true },
  { label: "International Importers" },
  { label: "Food Product Distributors" },
  { label: "Wholesalers" },
  { label: "Food Manufacturers" },
  { label: "Bulk Commodity Buyers" },
];

function GlobeVisual() {
  return (
    <svg
      className="globe-svg"
      viewBox="0 0 520 420"
      role="img"
      aria-label="Stylised trade routes from Pune, India to African markets"
    >
      <defs>
        <radialGradient id="globeGrad" cx="38%" cy="32%" r="80%">
          <stop offset="0%" stopColor="#6b4429" />
          <stop offset="55%" stopColor="#493020" />
          <stop offset="100%" stopColor="#33200f" />
        </radialGradient>
        <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E8B25C" />
          <stop offset="100%" stopColor="#C58A32" />
        </linearGradient>
      </defs>

      {/* orbit rings */}
      <ellipse cx="260" cy="210" rx="238" ry="238" fill="none" stroke="#C58A32" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 7" />
      <ellipse cx="260" cy="210" rx="196" ry="196" fill="none" stroke="#C58A32" strokeOpacity="0.18" strokeWidth="1" />

      {/* globe */}
      <circle cx="260" cy="210" r="150" fill="url(#globeGrad)" />
      <g fill="none" stroke="#FAF5E9" strokeOpacity="0.22" strokeWidth="1.2">
        <ellipse cx="260" cy="210" rx="62" ry="150" />
        <ellipse cx="260" cy="210" rx="118" ry="150" />
        <line x1="110" y1="210" x2="410" y2="210" />
        <path d="M132 150 Q260 185 388 150" />
        <path d="M132 270 Q260 235 388 270" />
        <path d="M168 105 Q260 132 352 105" />
        <path d="M168 315 Q260 288 352 315" />
      </g>
      {/* simplified continents hint */}
      <g fill="#FAF5E9" fillOpacity="0.14">
        <path d="M300 118 q34-14 52 4 q12 12-2 26 q-18 18-40 8 q-22-10-10-38z" />
        <path d="M250 205 q26-8 34 14 q6 18-8 34 q-12 14-24 4 q-14-12-12-30 q2-16 10-22z" />
        <path d="M180 140 q20-10 30 4 q8 12-4 22 q-14 10-26 0 q-12-12 0-26z" />
      </g>

      {/* routes: India (Pune) -> Africa */}
      <path d="M330 165 Q255 105 205 215" fill="none" stroke="url(#routeGrad)" strokeWidth="2.4" strokeDasharray="6 5" strokeLinecap="round" className="route-line" />
      <path d="M330 165 Q270 130 185 255" fill="none" stroke="url(#routeGrad)" strokeWidth="1.8" strokeDasharray="2 6" strokeLinecap="round" strokeOpacity="0.8" className="route-line" />

      {/* Pune marker */}
      <g>
        <circle cx="330" cy="165" r="16" fill="#C58A32" fillOpacity="0.25" className="marker-pulse" />
        <circle cx="330" cy="165" r="6" fill="#E8B25C" stroke="#FAF5E9" strokeWidth="2" />
      </g>
      {/* Africa markers */}
      <g>
        <circle cx="205" cy="215" r="18" fill="#315B43" fillOpacity="0.35" className="marker-pulse" />
        <circle cx="205" cy="215" r="6.5" fill="#7FB069" stroke="#FAF5E9" strokeWidth="2" />
      </g>
      <g>
        <circle cx="185" cy="255" r="5" fill="#7FB069" stroke="#FAF5E9" strokeWidth="1.6" />
      </g>

      <text x="330" y="138" textAnchor="middle" className="globe-label">Pune, India</text>
      <text x="205" y="198" textAnchor="middle" className="globe-label globe-label--green">Africa</text>
    </svg>
  );
}

export default function Markets() {
  return (
    <section id="markets" className="section markets" aria-label="Target Markets">
      <div className="container markets-grid">
        <div className="markets-copy">
          <Reveal>
            <p className="eyebrow eyebrow--green">
              <span className="eyebrow-line" aria-hidden="true" /> Target Markets
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="section-title">
              Connecting Indian Products with <span className="text-gold">Global Markets</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead">
              DIVATE NEXUS aims to connect Indian Jaggery Powder with international buyers and
              business partners, with a particular focus on African markets and opportunities
              across the globe.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ul className="market-chips">
              {MARKETS.map((m) => (
                <li key={m.label} className={m.primary ? "is-primary" : ""}>
                  {m.primary ? <IconGlobe size={16} /> : <IconPin size={16} />}
                  {m.label}
                  {m.primary && <span className="chip-note">Primary Focus</span>}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={320}>
            <p className="markets-note">
              Our outreach is focused on African countries and international bulk buyers seeking
              reliable Indian-origin supply and professional trade coordination.
            </p>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="markets-visual">
            <GlobeVisual />
            <div className="markets-visual-foot">
              <span className="legend-dot legend-dot--india" aria-hidden="true" /> Sourcing origin — India
              <span className="legend-dot legend-dot--africa" aria-hidden="true" /> Primary target market — Africa
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
