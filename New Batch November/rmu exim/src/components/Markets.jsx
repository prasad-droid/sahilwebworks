import './Markets.css';

const MARKETS = [
  {
    title: 'Domestic Market Opportunities',
    text: 'Supporting product enquiries and business opportunities within India.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l1-5h16l1 5"/><path d="M3 9a2 2 0 1 0 4 0a2 2 0 1 0 4 0a2 2 0 1 0 4 0a2 2 0 1 0 4 0"/><path d="M5 22V11.85M19 22V11.85M9 22v-6h6v6"/></svg>),
  },
  {
    title: 'International Importers',
    text: 'Connecting with importers seeking authentic Indian products.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>),
  },
  {
    title: 'Wholesalers & Distributors',
    text: 'Supporting bulk and trade-focused product requirements.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg>),
  },
  {
    title: 'Retail Businesses',
    text: 'Serving retailers looking for quality Indian product sourcing.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>),
  },
  {
    title: 'Corporate Buyers',
    text: 'Facilitating business enquiries for corporate and institutional needs.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9h1M9 13h1M9 17h1"/></svg>),
  },
  {
    title: 'Other Business Partners',
    text: 'Open to relevant partnerships and trade opportunities.',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg>),
  },
];

export default function Markets() {
  return (
    <section className="markets section" id="markets" aria-labelledby="markets-heading">
      <div className="markets-bg" aria-hidden="true">
        <svg className="markets-map" viewBox="0 0 1200 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="marketDots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.8" fill="rgba(197,161,90,0.13)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#marketDots)" />
          <g fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            <path d="M80 150l80-40 90 10 60 60-20 80-90 50-100-30-40-70z" />
            <path d="M170 330l70-30 80 50-10 90-80 60-70-70z" />
            <path d="M430 120l100-40 120 30 40 70-30 70-110 40-100-50-30-70z" />
            <path d="M470 340l90-40 100 40 20 90-70 90-110-20-50-80z" />
            <path d="M700 100l150-30 160 50 70 100-60 100-160 40-140-60-40-100z" />
            <path d="M940 370l80-20 70 50-20 70-90 20-60-60z" />
          </g>
          {/* connection lines from India */}
          <g stroke="rgba(197,161,90,0.35)" strokeWidth="1" fill="none">
            <path d="M735 290 C 620 240, 520 220, 430 200" />
            <path d="M735 290 C 640 330, 560 380, 500 420" />
            <path d="M735 290 C 800 240, 880 210, 960 220" />
            <path d="M735 290 C 820 340, 900 390, 980 420" />
            <path d="M735 290 C 600 200, 350 170, 220 200" />
            <path d="M735 290 C 560 360, 320 400, 240 380" />
          </g>
          <g fill="rgba(197,161,90,0.45)">
            <circle cx="430" cy="200" r="3" /><circle cx="500" cy="420" r="3" />
            <circle cx="960" cy="220" r="3" /><circle cx="980" cy="420" r="3" />
            <circle cx="220" cy="200" r="3" /><circle cx="240" cy="380" r="3" />
          </g>
          {/* India highlight */}
          <g>
            <circle cx="735" cy="290" r="7" fill="#C5A15A" />
            <circle cx="735" cy="290" r="16" fill="none" stroke="#C5A15A" strokeWidth="1" opacity="0.7" />
            <circle cx="735" cy="290" r="30" fill="none" stroke="#C5A15A" strokeWidth="0.8" opacity="0.35" />
            <circle cx="735" cy="290" r="48" fill="none" stroke="#C5A15A" strokeWidth="0.6" opacity="0.18" />
          </g>
        </svg>
      </div>

      <div className="container markets-inner">
        <div className="markets-content reveal">
          <p className="section-label section-label-light">Global Reach</p>
          <h2 className="section-heading section-heading-light" id="markets-heading">
            Connecting Indian Products to <span className="gold">Global Markets</span>
          </h2>
          <p className="section-desc section-desc-light markets-desc">
            RMU EXIM LLP aims to serve customers in domestic and international markets by promoting authentic Indian
            products and developing reliable business partnerships.
          </p>

          <div className="markets-origin">
            <span className="markets-origin-dot" aria-hidden="true"></span>
            <div>
              <p className="markets-origin-label">Business Origin</p>
              <p className="markets-origin-value">Goregaon, Mumbai, Maharashtra, India</p>
            </div>
          </div>

          <p className="markets-disclaimer">
            We welcome domestic and international business enquiries and aim to explore suitable market opportunities
            based on product requirements and business fit.
          </p>
        </div>

        <div className="markets-grid reveal reveal-delay-1">
          {MARKETS.map((item) => (
            <div className="market-card" key={item.title}>
              <div className="market-icon">{item.icon}</div>
              <div>
                <h3 className="market-title">{item.title}</h3>
                <p className="market-text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
