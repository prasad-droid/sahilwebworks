import { MARKETS } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

/** Stylised dotted world map rendered from land ranges. Markers show market FOCUS only. */
const ROWS = [
  [[14, 18], [30, 33], [39, 58]],
  [[4, 13], [15, 17], [29, 34], [36, 57]],
  [[3, 14], [28, 35], [36, 56]],
  [[3, 13], [28, 34], [36, 55]],
  [[4, 12], [29, 36], [37, 54]],
  [[5, 11], [29, 37], [38, 53]],
  [[6, 12], [11, 13], [28, 37], [40, 52]],
  [[9, 13], [28, 43], [44, 48], [50, 52]],
  [[11, 15], [29, 38], [40, 47], [50, 53]],
  [[12, 16], [29, 37], [45, 47], [50, 53]],
  [[12, 17], [30, 37], [45, 46], [51, 54]],
  [[13, 18], [30, 36], [51, 54]],
  [[13, 18], [31, 36], [39, 40], [52, 55]],
  [[14, 18], [31, 35], [39, 40], [52, 56]],
  [[14, 18], [32, 34], [40, 41], [53, 58]],
  [[15, 17], [32, 33], [53, 59]],
  [[15, 16], [54, 58]],
  [[], [54, 57]],
  [[], [55, 56]],
];

const MARKERS = [
  { label: 'India — Sourcing', x: 45.5, y: 9.5, kind: 'source' },
  { label: 'UAE — Market Focus', x: 40, y: 7.2, kind: 'focus' },
  { label: 'GCC — Market Focus', x: 42.5, y: 8.4, kind: 'focus' },
  { label: 'East Africa — Market Focus', x: 34, y: 11, kind: 'focus' },
];

function dots() {
  const out = [];
  ROWS.forEach((ranges, y) => {
    ranges.forEach(([a, b]) => {
      for (let x = a; x <= b; x += 1) out.push(<circle key={`${x}-${y}`} cx={x * 10 + 5} cy={y * 10 + 5} r="2.1" />);
    });
  });
  return out;
}

export default function MarketApproach() {
  return (
    <section id="markets" className="section section--grey">
      <div className="container">
        <SectionHeading
          eyebrow="Our Market Approach"
          title="Connecting Indian Sourcing with International Demand"
          lead="Our business development strategy focuses on connecting Indian sourcing capabilities with international demand — building long-term relationships with importers, distributors, wholesalers, retailers and sourcing partners."
        />

        <div className="market-grid">
          <Reveal className="map-panel">
            <div className="map-wrap" role="img" aria-label="Stylised world map highlighting India as sourcing base and the UAE, GCC and East Africa as market focus areas">
              <svg className="map-svg" viewBox="0 0 600 190" preserveAspectRatio="none" aria-hidden="true">
                <g className="map-dots">{dots()}</g>
                <path className="map-arc" d="M455 95 Q 425 45 400 72" />
                <path className="map-arc" d="M455 95 Q 432 55 425 84" />
                <path className="map-arc" d="M455 95 Q 400 85 345 110" />
              </svg>
              {MARKERS.map((m) => (
                <span
                  key={m.label}
                  className={`map-marker map-marker--${m.kind}`}
                  style={{ left: `${(m.x / 60) * 100}%`, top: `${(m.y / 19) * 100}%` }}
                >
                  <i aria-hidden="true" />
                  <span className="map-marker-label">{m.label}</span>
                </span>
              ))}
            </div>
            <p className="map-note">
              <Icon name="pin" size={15} />
              Market focus areas shown for business development — not existing export destinations or client locations.
            </p>
          </Reveal>

          <div className="market-list">
            {MARKETS.map((m, i) => (
              <Reveal key={m.title} delay={i * 80}>
                <article className="market-card">
                  <span className="market-pin"><Icon name="pin" size={20} /></span>
                  <div>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
