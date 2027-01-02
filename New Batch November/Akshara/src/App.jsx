import { useCallback, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Gallery from './components/Gallery'
import Services from './components/Services'
import WhyChoose from './components/WhyChoose'
import TargetCustomers from './components/TargetCustomers'
import GlobalMarket from './components/GlobalMarket'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import EnquiryDrawer from './components/EnquiryDrawer'
import { WhatsAppFloat, EnquiryBar } from './components/FloatingButtons'
import Reveal from './components/Reveal'
import Icon from './components/Icons'
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from './data/site'

function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <Reveal>
          <h2>Looking for Terry Towels or Ladies Garments in bulk?</h2>
          <p>
            Tell us your product, quantity and destination — importers, wholesalers, distributors,
            retailers and hotels are welcome.
          </p>
        </Reveal>
        <Reveal delay={120} className="cta-band-actions">
          <a
            className="btn btn-gold btn-lg"
            href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="whatsapp" size={18} /> Enquire on WhatsApp
          </a>
          <a className="btn btn-outline-light btn-lg" href="#contact">
            Send Business Enquiry
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export default function App() {
  // Enquiry list: { productId: quantityString } — persisted locally.
  const [enquiryItems, setEnquiryItems] = useState(() => {
    try {
      const saved = localStorage.getItem('akshara-enquiry-list')
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })
  const [drawerOpen, setDrawerOpen] = useState(false)

  const persist = useCallback((next) => {
    setEnquiryItems(next)
    try {
      localStorage.setItem('akshara-enquiry-list', JSON.stringify(next))
    } catch {
      /* storage unavailable — list still works in-memory */
    }
  }, [])

  const addToEnquiry = useCallback(
    (id, qty = '') => persist({ ...enquiryItems, [id]: qty }),
    [enquiryItems, persist]
  )
  const updateQty = useCallback(
    (id, qty) => persist({ ...enquiryItems, [id]: qty }),
    [enquiryItems, persist]
  )
  const removeItem = useCallback(
    (id) => {
      const next = { ...enquiryItems }
      delete next[id]
      persist(next)
    },
    [enquiryItems, persist]
  )
  const clearEnquiry = useCallback(() => persist({}), [persist])

  const goToContact = () => {
    setDrawerOpen(false)
    setTimeout(() => scrollToId('contact'), 60)
  }

  const count = Object.keys(enquiryItems).length

  return (
    <>
      <Header enquiryCount={count} onOpenEnquiry={() => setDrawerOpen(true)} />
      <main>
        <Hero onExplore={() => scrollToId('products')} />
        <About />
        <Products
          enquiryItems={enquiryItems}
          onAddToEnquiry={addToEnquiry}
          onOpenEnquiry={() => setDrawerOpen(true)}
        />
        <Gallery />
        <Services />
        <WhyChoose />
        <TargetCustomers />
        <GlobalMarket />
        <CtaBand />
        <Testimonials />
        <Contact enquiryItems={enquiryItems} onClearEnquiry={clearEnquiry} />
      </main>
      <Footer />

      <EnquiryDrawer
        open={drawerOpen}
        items={enquiryItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={clearEnquiry}
        onGoToContact={goToContact}
      />
      <EnquiryBar count={count} onOpen={() => setDrawerOpen(true)} />
      <WhatsAppFloat />
    </>
  )
}
