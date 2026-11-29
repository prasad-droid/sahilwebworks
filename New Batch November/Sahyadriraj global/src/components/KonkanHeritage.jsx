import kokum from '../assets/images/heritage-kokum.jpg'
import cashewMango from '../assets/images/heritage-cashew-mango.jpg'
import traditionalFood from '../assets/images/heritage-food.jpg'
import agriculture from '../assets/images/heritage-agriculture.jpg'
import handicrafts from '../assets/images/heritage-handicrafts.jpg'
import culture from '../assets/images/heritage-culture.jpg'

const gallery = [
  { image: kokum, alt: 'Kokum juice, a signature Konkan beverage', title: 'Kokum Heritage', caption: 'The flavour of the Western Ghats' },
  { image: cashewMango, alt: 'Fresh mangoes and cashews, prized Konkan produce', title: 'Cashew & Mango', caption: 'Orchards that define the coast' },
  { image: traditionalFood, alt: 'Traditional fruit papad, a Konkan food specialty', title: 'Traditional Konkan Food', caption: 'Recipes carried through generations' },
  { image: agriculture, alt: 'Rice fields and crops cultivated in Konkan', title: 'Local Agriculture', caption: 'Farmed with patience and pride' },
  { image: handicrafts, alt: 'Local textile and craft work from Maharashtra', title: 'Traditional Handicrafts', caption: 'Skilled hands, lasting beauty' },
  { image: culture, alt: 'Flowers used in Konkan festivals and cultural traditions', title: 'Regional Culture & Festivals', caption: 'An identity celebrated year-round' },
]

function KonkanHeritage() {
  return (
    <section className="section heritage-section" id="heritage" aria-labelledby="heritage-title">
      <div className="container">
        <div className="heritage-heading" data-reveal>
          <div>
            <p className="eyebrow">Konkan Culture & Heritage</p>
            <h2 id="heritage-title" className="section-title">Rooted in Heritage. <em>Connected to the World.</em></h2>
          </div>
          <p className="heritage-description">
            Konkan is a land of natural beauty, rich traditions, agricultural diversity and unique cultural
            heritage. We believe its identity deserves recognition beyond geographical boundaries.
          </p>
        </div>

        <div className="heritage-gallery">
          {gallery.map((item, index) => (
            <figure className={`heritage-tile heritage-tile-${index + 1}`} key={item.title} data-reveal style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}>
              <img src={item.image} alt={item.alt} loading="lazy" width="1200" height="800" />
              <figcaption>
                <span className="heritage-index">{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.caption}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="heritage-footnote" data-reveal>
          From the Roots of India to the Opportunities of the World.
        </p>
      </div>
    </section>
  )
}

export default KonkanHeritage
