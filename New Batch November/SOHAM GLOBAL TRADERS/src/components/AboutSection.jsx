import { CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="section section--beige" data-reveal>
      <div className="container about__grid">
        <div className="about__media" data-reveal="right">
          <img
            src="/images/about-cotton-bags.jpg"
            alt="Cotton handbags and shopping bags in a clean natural setting"
          />
        </div>
        <div className="about__copy" data-reveal="left">
          <span className="eyebrow">About Us</span>
          <h2>About Soham Global Traders</h2>
          <p>
            Soham Global Traders is a Mumbai-based export house working with natural cotton handbags
            and shopping bags for international buyers. We combine honest communication, small-batch
            flexibility and practical customisation to serve retailers, boutiques and gifting brands.
          </p>
          <p>
            From everyday carry totes to reusable shopping bags and fully buyer-designed collections,
            every product is developed around the needs of the customer, not the other way around.
          </p>
          <ul className="about__points">
            <li className="about__point">
              <CheckCircle2 aria-hidden="true" />
              Quality cotton materials with dependable finishing
            </li>
            <li className="about__point">
              <CheckCircle2 aria-hidden="true" />
              Custom sizing, colours, artwork and branding
            </li>
            <li className="about__point">
              <CheckCircle2 aria-hidden="true" />
              Bulk and private-label production support
            </li>
            <li className="about__point">
              <CheckCircle2 aria-hidden="true" />
              Export logistics and documentation handled
            </li>
          </ul>
          <a className="btn btn--outline" href="#contact">
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  );
}
