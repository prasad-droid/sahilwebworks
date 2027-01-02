import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Activities from './components/Activities'
import WhyChoose from './components/WhyChoose'
import NriSection from './components/NriSection'
import LearningJourney from './components/LearningJourney'
import Philosophy from './components/Philosophy'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Activities />
        <WhyChoose />
        <NriSection />
        <LearningJourney />
        <Philosophy />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
