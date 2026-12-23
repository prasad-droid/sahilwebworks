import { countries } from "../data/countries";
import "../styles/markets.css";

const GlobalMarkets = () => {
  // Approximate equirectangular positions (percent of map width / height).
  const markers = [
    { name: "USA", top: "32%", left: "22.8%", labelTop: "26.5%", labelLeft: "18%" },
    { name: "Brazil", top: "66%", left: "35.8%", labelTop: "71%", labelLeft: "30%" },
    { name: "Spain", top: "31.5%", left: "48.9%", labelTop: "25.5%", labelLeft: "45%" },
    { name: "UAE", top: "42.5%", left: "65%", labelTop: "47.5%", labelLeft: "59%" },
    { name: "India", top: "44%", left: "71.7%", labelTop: "49.5%", labelLeft: "69%", highlight: true },
    { name: "China", top: "35%", left: "79.2%", labelTop: "29.5%", labelLeft: "81%" },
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
              className={`market-card reveal delay-${(idx % 3) + 1}`}
            >
              <span className="market-flag">{country.flag}</span>
              <h3>{country.name}</h3>
              <p>{country.description}</p>
            </div>
          ))}
        </div>
        <div className="world-map">
          <div className="world-map-bg" aria-hidden="true" />
          <span className="map-legend">
            <span className="legend-dot legend-source" /> Sourcing: India
            <span className="legend-dot legend-target" /> Target markets
          </span>
          {markers.map((marker) => (
            <div key={marker.name}>
              <span
                className={`map-marker ${
                  marker.highlight ? "map-marker-source" : ""
                }`}
                style={{ top: marker.top, left: marker.left }}
                title={marker.name}
              />
              <span
                className={`map-label ${
                  marker.highlight ? "map-label-source" : ""
                }`}
                style={{ top: marker.labelTop, left: marker.labelLeft }}
              >
                {marker.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalMarkets;
