import { COMPANY } from '../data/site';
import '../styles/globalreach.css';

const GLOBAL_POINTS = [
  { label: 'India', x: '22%', y: '55%', accent: true },
  { label: 'UAE', x: '42%', y: '35%' },
  { label: 'Europe', x: '58%', y: '30%' },
  { label: 'USA', x: '78%', y: '45%' },
  { label: 'SE Asia', x: '82%', y: '65%' },
];

const GlobalReach = () => {
  return (
    <section id="global-reach" className="section section-alt reveal">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Global Reach</span>
          <h2>Connecting India With Global Markets.</h2>
          <p>Trusted trading links from Indian suppliers to international buyers worldwide.</p>
        </div>

        <div className="network-wrap">
          <div className="network-svg">
            <svg viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="netGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#163d32" stopOpacity="0" />
                  <stop offset="50%" stopColor="#c9a45c" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#163d32" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M 220 330 Q 500 100 780 330 T 220 330" stroke="url(#netGrad2)" strokeWidth="2" fill="none" strokeOpacity="0.5" />
              <circle cx="220" cy="330" r="6" fill="#c9a45c" opacity="0.9" />
              <circle cx="780" cy="330" r="6" fill="#c9a45c" opacity="0.9" />
              <line x1="220" y1="330" x2="780" y2="330" stroke="#247a58" strokeWidth="1" opacity="0.3" />
            </svg>
          </div>
          <div className="network-labels">
            {GLOBAL_POINTS.map((p, i) => (
              <div
                key={p.label}
                className={`network-dot${p.accent ? ' accent' : ''}`}
                style={{ left: p.x, top: p.y }}
              >
                <span className="dot-label">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalReach;
