import React from 'react';
import Reveal from './Reveal';

/* Stylised trade-route illustration: India as sourcing origin with arcs
   toward global buyer regions. No specific destination countries are claimed. */
function TradeMap() {
  const routes = [
    'M 250 150 C 210 105, 150 92, 96 108',
    'M 250 150 C 300 98, 360 86, 414 106',
    'M 250 150 C 330 128, 410 138, 462 172',
    'M 250 150 C 190 176, 140 196, 108 232',
    'M 250 150 C 300 186, 356 204, 404 238',
    'M 250 150 C 238 188, 232 222, 236 254',
  ];
  const endpoints = [
    [96, 108],
    [414, 106],
    [462, 172],
    [108, 232],
    [404, 238],
    [236, 254],
  ];
  return (
    <svg
      className="trade-map"
      viewBox="0 0 560 300"
      role="img"
      aria-label="Illustration of trade routes from India to global markets"
    >
      {routes.map((d, i) => (
        <path key={i} d={d} className="trade-route" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      {endpoints.map(([x, y], i) => (
        <g key={i} className="trade-endpoint">
          <circle cx={x} cy={y} r="10" className="trade-pulse" style={{ animationDelay: `${i * 0.5}s` }} />
          <circle cx={x} cy={y} r="4" />
        </g>
      ))}
      <g className="trade-origin">
        <circle cx="250" cy="150" r="26" className="trade-origin-ring" />
        <circle cx="250" cy="150" r="9" />
        <text x="250" y="196" textAnchor="middle" className="trade-origin-label">
          INDIA
        </text>
        <text x="250" y="212" textAnchor="middle" className="trade-origin-sub">
          Sourcing Origin
        </text>
      </g>
    </svg>
  );
}

export default function GlobalReach() {
  return (
    <section id="global" className="section global-reach">
      <div className="container global-grid">
        <Reveal>
          <div className="global-panel">
            <TradeMap />
          </div>
        </Reveal>

        <div className="global-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" /> Global Market Presence
            </p>
            <h2>Taking Indian Products Across Borders</h2>
            <p>
              Our objective is to create opportunities for Indian spices, dehydrated products and
              traditional items in international markets by connecting with buyers, retailers,
              distributors and industry partners across the globe.
            </p>
            <p>
              From our base in Pune, Maharashtra, we coordinate sourcing for domestic and
              international requirements — with transparent communication at every step.
            </p>
            <a href="#contact" className="btn btn-terracotta">
              Discuss Your Sourcing Requirement
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
