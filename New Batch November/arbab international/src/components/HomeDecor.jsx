import { CATEGORIES, DECOR_LIST, DECOR_PRODUCTS } from '../data/siteData.js';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';
import { goToEnquiry } from '../utils/enquiry.js';

/**
 * Home Décor vertical — uses the company-supplied photos of lotus diyas and
 * metal candle holders. The supplied product film is included as
 * /media/decor-film.mp4: the original carried a third party's baked-in brand
 * banners and phone numbers, so the studio centre footage was cropped clean
 * (audio removed, web-sized) to avoid misbranding ARBAB INTERNATIONAL.
 */
export default function HomeDecor() {
  return (
    <section id="decor" className="section section--warm">
      <div className="container">
        <div className="decor-head">
          <Reveal>
            <p className="eyebrow">Vertical 03 · Home Décor &amp; Lifestyle</p>
            <h2>Indian Home Décor &amp; Lifestyle Collection</h2>
            <p className="sec-lead sec-lead--left">
              Offering selected Indian decorative and lifestyle products for international retail
              and wholesale markets — captured here in the collection&rsquo;s own photography.
            </p>
            <ul className="check-list">
              {DECOR_LIST.map((d) => (
                <li key={d}><Icon name="check" size={17} /> {d}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-navy"
              onClick={() => goToEnquiry(CATEGORIES[2], '')}
            >
              Enquire About Home Décor
            </button>
          </Reveal>

          <Reveal className="decor-film" delay={120}>
            <div className="film-frame">
              <video
                src="/media/decor-film.mp4"
                poster="/media/decor-film-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                aria-label="Product film of gold lotus diya and candle holder collection"
              />
            </div>
            <p className="film-cap">
              <Icon name="sparkle" size={16} /> Lotus diya &amp; candle-holder collection — product film
            </p>
          </Reveal>
        </div>

        <div className="decor-gallery">
          {DECOR_PRODUCTS.map((p, i) => (
            <Reveal key={p.name} className={i === 0 ? 'decor-gallery-item--wide' : ''} delay={i * 80}>
              <figure className="decor-card">
                <img src={p.image} alt={p.alt} loading="lazy" width="1000" height="800" />
                <figcaption>
                  <div>
                    <strong>{p.name}</strong>
                    <small>{p.detail}</small>
                  </div>
                  <button
                    type="button"
                    className="decor-enquire"
                    aria-label={`Enquire about ${p.name}`}
                    onClick={() => goToEnquiry(CATEGORIES[2], p.name)}
                  >
                    <Icon name="arrow" size={17} />
                  </button>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="decor-note">
          Photography shown is of supplied collection pieces. Final designs, finishes and quantities are confirmed against your enquiry.
        </p>
      </div>
    </section>
  );
}
