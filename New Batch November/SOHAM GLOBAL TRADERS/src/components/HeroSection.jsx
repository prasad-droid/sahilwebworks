import { ArrowRight, Leaf, Package, PenTool } from 'lucide-react';
import { waLink } from '../data/site';

export default function HeroSection() {
  return (
    <section id="home" className="hero section section--offwhite" data-reveal>
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow">India-Based Cotton Bag Export</span>
          <h1>Quality You Can Carry</h1>
          <p className="section-lead">
            Soham Global Traders is an India-based export house specialising in natural cotton
            handbags and reusable shopping bags — from simple everyday totes to fully custom branded
            designs for retail chains and gifting brands around the world.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#products">
              Explore Our Products
              <ArrowRight aria-hidden="true" />
            </a>
            <a className="btn btn--outline" href={waLink()}>
              <PenTool aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>
          <ul className="hero__assurances">
            <li className="hero__assurance">
              <Leaf aria-hidden="true" />
              <span>Natural cotton materials</span>
            </li>
            <li className="hero__assurance">
              <PenTool aria-hidden="true" />
              <span>Custom design &amp; branding</span>
            </li>
            <li className="hero__assurance">
              <Package aria-hidden="true" />
              <span>Bulk &amp; private-label orders</span>
            </li>
          </ul>
        </div>
        <div className="hero__media" data-reveal="right">
          <div className="hero__frame">
            <img
              className="hero__img"
              src="/images/hero-cotton-tote.jpg"
              alt="Natural cotton tote handbag with sturdy handles in soft studio light"
            />
            <div className="hero__badge">
              <span className="hero__badge-title">Export-ready</span>
              <span className="hero__badge-text">Cotton bags for retail &amp; gifting buyers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
