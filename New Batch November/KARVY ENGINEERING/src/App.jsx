import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Services from './components/Services'
import VisionMission from './components/VisionMission'
import CoreValues from './components/CoreValues'
import WhyChooseUs from './components/WhyChooseUs'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [selectedProduct, setSelectedProduct] = useState('')

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleProductEnquiry = (productName) => {
    setSelectedProduct(productName)
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products onEnquire={handleProductEnquiry} />
        <Services />
        <VisionMission />
        <CoreValues />
        <WhyChooseUs />
        <Portfolio />
        <Contact
          selectedProduct={selectedProduct}
          onProductChange={setSelectedProduct}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App
