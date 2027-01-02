import Reveal, { SectionHeading } from './Reveal'
import Icon from './Icons'

const CUSTOMERS = [
  { icon: 'globe', title: 'International Importers', text: 'Buyers sourcing Indian Terry Towels and Ladies Garments for overseas markets.' },
  { icon: 'box', title: 'Wholesale Buyers', text: 'Bulk and wholesale enquiries for onward distribution and resale.' },
  { icon: 'truck', title: 'Distributors', text: 'Regional partners building dependable textile supply lines.' },
  { icon: 'store', title: 'Retailers', text: 'Retail businesses refreshing towel and apparel assortments.' },
  { icon: 'layers', title: 'Textile Traders', text: 'Traders looking for organised, catalogue-led textile sourcing.' },
  { icon: 'building', title: 'Hotels & Garment Stores', text: 'Hospitality buyers and garment stores with recurring requirements.' },
]

export default function TargetCustomers() {
  return (
    <section className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow="Who We Serve"
          title="Serving Buyers Across Multiple Markets"
          text="We welcome domestic and international business buyers looking for quality Terry Towels and Ladies Garments. Our objective is to develop strong business connections and explore opportunities across different markets."
        />
        <div className="customer-grid">
          {CUSTOMERS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 90}>
              <article className="customer-card">
                <span className="customer-icon">
                  <Icon name={c.icon} size={26} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
