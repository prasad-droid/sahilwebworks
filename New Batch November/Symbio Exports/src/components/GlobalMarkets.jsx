import { countries } from "../data/countries";
import "../styles/markets.css";

const GlobalMarkets = () => {
  const markerPositions = [
    { name: "India", top: "52%", left: "72%", labelPos: { top: "48%", left: "68%" } },
    { name: "UAE", top: "46%", left: "62%", labelPos: { top: "42%", left: "58%" } },
    { name: "Brazil", top: "68%", left: "28%", labelPos: { top: "64%", left: "24%" } },
    { name: "USA", top: "42%", left: "18%", labelPos: { top: "38%", left: "14%" } },
    { name: "China", top: "38%", left: "78%", labelPos: { top: "34%", left: "82%" } },
    { name: "Spain", top: "44%", left: "38%", labelPos: { top: "40%", left: "34%" } },
  ];

  return (
    <section className="markets" id="markets">
      <div className="container">
        <div className="section-header">
          <span className="kicker">Global Markets</span>
          <h2>Connecting India With Global Markets</h2>
          <p>
            Expanding international trade opportunities through quality-focused
            food exports. These are target markets for our business.
          </p>
        </div>
        <div className="markets-grid">
          {countries.map((country, idx) => (
            <div
              key={country.code}
              className={`market-card reveal delay-${idx % 3 + 1}`}
            >
              <span className="market-flag">{country.flag}</span>
              <h3>{country.name}</h3>
              <p>{country.description}</p>
            </div>
          ))}
        </div>
        <div className="world-map">
          <div className="map-placeholder">🗺️</div>
          {markerPositions.map((marker, idx) => (
            <>
              <div
                key={`${marker.name}-marker`}
                className="map-marker"
                style={{ top: marker.top, left: marker.left }}
                title={marker.name}
              />
              <div
                key={`${marker.name}-label`}
                className="map-label"
                style={{ top: marker.labelPos.top, left: marker.labelPos.left }}
              >
                {marker.name}
              </div>
            </>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalMarkets;

