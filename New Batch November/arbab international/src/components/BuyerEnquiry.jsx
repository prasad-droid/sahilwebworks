import { CATEGORIES } from '../data/siteData.js';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

export default function BuyerEnquiry() {
  return (
    <section className="section buyer">
      <div className="container">
        <Reveal className="buyer-panel">
          <span className="buyer-icon"><Icon name="globe" size={34} /></span>
          <h2>Looking for Reliable Indian Product Sourcing?</h2>
          <p>
            Connect with Arbab International to explore our diversified portfolio of agricultural
            commodities, fashion and jewellery, home décor and lifestyle products. We welcome
            enquiries from importers, wholesalers, distributors, retailers and international
            sourcing partners.
          </p>
          <div className="hero-ctas buyer-ctas">
            <button type="button" className="btn btn-gold btn-lg" onClick={() => goToEnquiry('', '')}>
              Send Your Enquiry
            </button>
            <button type="button" className="btn btn-navy btn-lg" onClick={() => goToEnquiry(CATEGORIES[3], '')}>
              Discuss Business Opportunities
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
