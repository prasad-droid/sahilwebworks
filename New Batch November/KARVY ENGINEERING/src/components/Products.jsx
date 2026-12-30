import ProductCard from './ProductCard'

const products = [
  {
    index: '01',
    tag: 'Pharmaceutical',
    title: 'Pharma Machinery Spares',
    description:
      'Precision-manufactured spares and components designed to support reliable performance in pharmaceutical machinery and production environments.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Precision engineering components being measured in a manufacturing workshop',
    items: [
      'Tablet press spares',
      'Tablet press tooling',
      'Precision components',
      'Packaging machinery components',
    ],
  },
  {
    index: '02',
    tag: 'Fabrication',
    title: 'Stainless Steel & Fabricated Products',
    description:
      'Quality stainless steel and fabricated solutions built for durability, hygiene, and dependable use across industrial and pharmaceutical applications.',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Metal fabrication and welding work in an industrial workshop',
    items: [
      'Gaskets',
      'SS vessels',
      'SS bins',
      'Industrial trolleys',
      'Stainless steel fabricated components',
    ],
  },
  {
    index: '03',
    tag: 'Custom Engineering',
    title: 'Equipment & Customised Machinery',
    description:
      'Purpose-built equipment assemblies and customised machinery solutions developed to match specific operational requirements.',
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Industrial machinery and equipment in a manufacturing facility',
    items: [
      'Equipment assemblies',
      'Customised machinery solutions',
      'Industrial engineering assemblies',
    ],
  },
  {
    index: '04',
    tag: 'Wiring',
    title: 'Cables & Wiring Products',
    description:
      'Essential electrical cabling and wiring products sourced to support safe, organized, and efficient industrial installations.',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Electrical power infrastructure and industrial wiring',
    items: [
      'Electrical cables',
      'Industrial wires',
      'Cable ties',
    ],
  },
  {
    index: '05',
    tag: 'Electrical & Electronic',
    title: 'Electrical & Electronic Products',
    description:
      'A dependable range of electrical and electronic products to support industrial operations, control panels, and power distribution needs.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Electrical switchgear and control panel components',
    items: [
      'SMPS',
      'Switchgears',
      'Tube lights',
      'MCBs',
      'MCCBs',
      'Contactors',
      'Relays',
    ],
  },
]

function Products({ onEnquire }) {
  return (
    <section className="section section--white products" id="products" aria-labelledby="products-heading">
      <div className="container">
        <div className="section__header section__header--row reveal">
          <div>
            <p className="section__eyebrow">
              <span className="section__eyebrow-line" aria-hidden="true" />
              Products &amp; Solutions
            </p>
            <h2 className="section__heading" id="products-heading">
              Our Products &amp; <span className="text-accent">Engineering Solutions</span>
            </h2>
          </div>
          <p className="section__lead section__lead--right">
            A focused portfolio of pharmaceutical, industrial, and electrical products
            built to support your operations with quality and reliability.
          </p>
        </div>

        <div className="products__grid">
          {products.map((product) => (
            <div className="reveal" key={product.title}>
              <ProductCard product={product} onEnquire={onEnquire} />
            </div>
          ))}
        </div>

        <p className="products__note">
          Looking for a specific component or requirement?{' '}
          <button
            type="button"
            className="products__note-link"
            onClick={() => {
              onEnquire('General Product Enquiry')
            }}
          >
            Send us an enquiry
          </button>{' '}
          and our team will assist you.
        </p>
      </div>
    </section>
  )
}

export default Products
