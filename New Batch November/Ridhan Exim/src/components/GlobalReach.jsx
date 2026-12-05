import { useState, useEffect } from 'react';
import '../styles/globalreach.css';

const GLOBAL_POINTS = [
  { label: 'India', x: '27%', y: '55%', accent: true },
  { label: 'Middle East', x: '45%', y: '48%' },
  { label: 'Europe', x: '62%', y: '40%' },
  { label: 'Southeast Asia', x: '68%', y: '66%' },
  { label: 'North America', x: '22%', y: '30%' },
  { label: 'Africa', x: '48%', y: '62%' },
];

const GlobalReach = () => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <section id="global-reach" className={`global-reach section section-dark reveal${isMounted ? ' is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Global Reach</span>
          <h2>Connecting India With Global Markets.</h2>
          <p>India as the sourcing hub, connected to international destinations across continents.</p>
        </div>
        <div className="network-wrap">
          <div className="network-svg">
            <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c9a45c" />
                  <stop offset="100%" stopColor="#247a58" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {/* Animated connector lines */}
              <line x1="270" y1="330" x2="450" y2="288" stroke="url(#lineGrad)" strokeWidth="2.2" opacity="0.6" />
              <line x1="450" y1="288" x2="620" y2="240" stroke="url(#lineGrad)" strokeWidth="2.2" opacity="0.6" />
              <line x1="270" y1="330" x2="220" y2="180" stroke="url(#lineGrad)" strokeWidth="2.2" opacity="0.6" />
              <line x1="270" y1="330" x2="680" y2="396" stroke="url(#lineGrad)" strokeWidth="2.2" opacity="0.6" />
              <line x1="450" y1="288" x2="480" y2="372" stroke="url(#lineGrad)" strokeWidth="2.2" opacity="0.6" />
              <line x1="680" y1="396" x2="620" y2="240" stroke="url(#lineGrad)" strokeWidth="2.2" opacity="0.6" />
              <circle cx="270" cy="330" r="13" fill="#c9a45c" />
              <circle cx="450" cy="288" r="10" fill="#247a58" />
              <circle cx="620" cy="240" r="9" fill="#247a58" />
              <circle cx="680" cy="396" r="8" fill="#247a58" />
              <circle cx="220" cy="180" r="9" fill="#247a58" />
              <circle cx="480" cy="372" r="8" fill="#247a58" />
            </svg>
          </div>
          <div className="network-labels">
            {GLOBAL_POINTS.map((p) => (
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


