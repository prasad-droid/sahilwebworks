import useReveal from './hooks/useReveal.js';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ProductSection from './components/ProductSection.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import TradeProcess from './components/TradeProcess.jsx';
import VisionSection from './components/VisionSection.jsx';
import Testimonials from './components/Testimonials.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <HeroSection />
        <AboutSection />
        <ProductSection />
        <WhyChooseUs />
        <TradeProcess />
        <VisionSection />
        <Testimonials />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
