import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import ExportQuality from './components/ExportQuality.jsx'
import GlobalBuyers from './components/GlobalBuyers.jsx'
import BusinessApproach from './components/BusinessApproach.jsx'
import CTASection from './components/CTASection.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import useScrollReveal from './hooks/useScrollReveal.js'
import { scrollToSection } from './utils/scroll.js'

export default function App() {
  const [preselect, setPreselect] = useState({ name: '', token: 0 })

  useScrollReveal()

  const handleEnquire = (productName) => {
    setPreselect((prev) => ({ name: productName, token: prev.token + 1 }))
    scrollToSection('contact')
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products onEnquire={handleEnquire} />
        <WhyChooseUs />
        <ExportQuality />
        <GlobalBuyers />
        <BusinessApproach />
        <CTASection />
        <Contact preselect={preselect} />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
