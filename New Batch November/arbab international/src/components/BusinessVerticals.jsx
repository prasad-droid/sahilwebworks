import { VERTICALS } from '../data/siteData.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

export default function BusinessVerticals() {
  return (
    <section id="products" className="section section--grey">
      <div className="container">
        <SectionHeading
          eyebrow="Our Products"
          title="Our Products & Global Trading Portfolio"
          lead="Four business verticals connecting Indian sourcing with international demand — from agricultural commodities to fashion, home décor and customised global sourcing."
        />

        <div className="verticals-grid">
          {VERTICALS.map((v, i) => (
            <Reveal key={v.no} delay={i * 90}>
              <article className="vertical-card">
                <div className="vertical-media">
                  <img src={v.image} alt={v.alt} loading="lazy" width="800" height="560" />
                  <span className="vertical-no">{v.no}</span>
                </div>
                <div className="vertical-body">
                  <h3>{v.heading}</h3>
                  <p className="vertical-sub">{v.title}</p>
                  <p>{v.short}</p>
                  <div className="vertical-actions">
                    <a href={v.href} className="link-arrow">View range <Icon name="arrow" size={16} /></a>
                    <button type="button" className="link-arrow link-arrow--gold" onClick={() => goToEnquiry(v.category, '')}>
                      Enquire <Icon name="arrow" size={16} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
