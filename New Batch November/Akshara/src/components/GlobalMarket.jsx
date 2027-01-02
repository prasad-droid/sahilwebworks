import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'

// Coarse dotted world map: each row lists land spans [start, end]
// on a 64-column grid. India cells are highlighted in gold.
const ROWS = [
  [[9, 13], [32, 35], [48, 56]],
  [[6, 15], [31, 36], [44, 59]],
  [[4, 17], [30, 37], [40, 60]],
  [[5, 16], [30, 36], [42, 59]],
  [[6, 15], [31, 35], [38, 41], [43, 58]],
  [[7, 14], [32, 34], [30, 37], [42, 57]],
  [[8, 13], [13, 16], [30, 38], [42, 55]],
  [[9, 12], [15, 19], [31, 38], [43, 46], [50, 52]],
  [[15, 20], [32, 38], [43, 45], [50, 53]],
  [[16, 21], [33, 37], [44, 45], [51, 53]],
  [[16, 20], [34, 37], [44, 44], [51, 53]],
  [[17, 20], [35, 37], [52, 57]],
  [[17, 19], [35, 36], [52, 56]],
  [[18, 19], [51, 58]],
  [[18, 18], [52, 57]],
  [[53, 56]],
]

const COLS = 64
const STEP = 14
const W = COLS * STEP
const H = ROWS.length * STEP + 30
const indiaX = 44.5 * STEP
const indiaY = 8 * STEP + 24

function isIndia(x, y) {
  return x >= 42 && x <= 47 && y >= 6 && y <= 10
}

export default function GlobalMarket() {
  const dots = []
  ROWS.forEach((spans, y) =>
    spans.forEach(([a, b]) => {
      for (let x = a; x <= b; x++) dots.push({ x, y })
    })
  )

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Global Reach"
          title="Connecting Indian Textiles to Global Markets"
          text="AKSHARA NOVAA EXIM aims to connect quality Indian textile products with domestic and international markets, creating business opportunities for buyers and partners."
        />

        <Reveal className="world-map-card">
          <svg
            className="world-map"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Dotted world map highlighting India as the origin of AKSHARA NOVAA EXIM textiles"
          >
            {dots.map((d, i) => {
              const india = isIndia(d.x, d.y)
              return (
                <circle
                  key={i}
                  cx={d.x * STEP + STEP / 2}
                  cy={d.y * STEP + 18}
                  r={india ? 4.6 : 3.1}
                  className={india ? 'dot dot--india' : 'dot'}
                />
              )
            })}

            {/* Trade arcs from India — generic connectivity, no country claims */}
            <path d={`M ${indiaX} ${indiaY} Q 230 30, 120 105`} className="trade-arc" />
            <path d={`M ${indiaX} ${indiaY} Q 480 40, 470 78`} className="trade-arc" />
            <path d={`M ${indiaX} ${indiaY} Q 720 60, 770 120`} className="trade-arc" />
            <path d={`M ${indiaX} ${indiaY} Q 700 190, 760 205`} className="trade-arc" />
            <path d={`M ${indiaX} ${indiaY} Q 380 190, 250 205`} className="trade-arc" />

            <circle cx={indiaX} cy={indiaY} r="13" className="india-pulse" />
            <circle cx={indiaX} cy={indiaY} r="6" className="india-core" />
          </svg>

          <div className="world-map-legend">
            <span>
              <i className="legend-dot legend-dot--india" /> India — Pandharpur, Maharashtra (origin)
            </span>
            <span>
              <i className="legend-dot" /> Domestic &amp; international market opportunities
            </span>
          </div>
        </Reveal>

        <div className="global-points">
          <Reveal>
            <span className="global-point">
              <Icon name="pin" size={20} /> <strong>Based in India</strong> — 413304, Pandharpur,
              Maharashtra
            </span>
          </Reveal>
          <Reveal delay={100}>
            <span className="global-point">
              <Icon name="globe" size={20} /> <strong>Open to global enquiries</strong> from importers
              and bulk buyers
            </span>
          </Reveal>
          <Reveal delay={200}>
            <span className="global-point">
              <Icon name="handshake" size={20} /> <strong>Long-term partnerships</strong> across
              domestic and international markets
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
