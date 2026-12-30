/* ========================================
   Global Markets Component
   ======================================== */

import { Globe } from 'lucide-react';

const GlobalMarkets = () => {
  const markets = [
    {
      name: 'UAE',
      description: 'Middle East trade opportunities',
    },
    {
      name: 'Europe',
      description: 'European Union markets',
    },
    {
      name: 'Africa',
      description: 'African trade corridors',
    },
    {
      name: 'Southeast Asia',
      description: 'ASEAN region markets',
    },
    {
      name: 'Other Markets',
      description: 'Global trade opportunities',
    },
  ];

  return (
    <section id="markets" className="global-markets section-padding" aria-labelledby="markets-heading">
      <div className="container">
        <div className="global-markets-content">
          <h2 id="markets-heading">Connecting Indian Products with Global Markets</h2>
          <p>
            EXIMBYSJ targets international markets for Indian product exports. These regions
            represent business opportunities for our product range.
          </p>
        </div>

        <div className="markets-grid">
          {markets.map((market, idx) => (
            <div key={market.name} className="market-card">
              <div className="market-icon"><Globe size={24} /></div>
              <h3>{market.name}</h3>
              <p>{market.description}</p>
            </div>
          ))}
        </div>

        <p className="market-disclaimer">
          These are target markets and business opportunities. EXIMBYSJ does not imply established
          customers, completed exports, or operational offices in these regions.
        </p>
      </div>
    </section>
  );
};

export default GlobalMarkets;