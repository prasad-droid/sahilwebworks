import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import KonkanHeritage from './components/KonkanHeritage.jsx'
import MissionVision from './components/MissionVision.jsx'
import TradeApproach from './components/TradeApproach.jsx'
import PartnerWithUs from './components/PartnerWithUs.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import { scrollToSection } from './utils/scroll.js'
import './styles/navbar.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/products.css'
import './styles/services.css'
import './styles/contact.css'
import './styles/footer.css'
import './styles/sections.css'

function App() {
  const [enquiryProduct, setEnquiryProduct] = useState('')

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const handleExploreProduct = (productName) => {
    setEnquiryProduct(productName)
    scrollToSection('contact')
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products onExplore={handleExploreProduct} />
        <Services />
        <WhyChooseUs />
        <KonkanHeritage />
        <MissionVision />
        <TradeApproach />
        <PartnerWithUs />
        <FAQ />
        <Contact selectedProduct={enquiryProduct} />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
