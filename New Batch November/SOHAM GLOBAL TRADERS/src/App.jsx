import { useEffect } from 'react';

import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ProductPortfolio from './components/ProductPortfolio.jsx';
import CustomizationSection from './components/CustomizationSection.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import ExportServices from './components/ExportServices.jsx';
import ExportProcess from './components/ExportProcess.jsx';
import SustainabilitySection from './components/SustainabilitySection.jsx';
import VisionSection from './components/VisionSection.jsx';
import Testimonials from './components/Testimonials.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import { useRevealOnScroll } from './hooks/useRevealOnScroll.js';

function App() {
  useRevealOnScroll();

  useEffect(() => {
    document.documentElement.classList.add('js-ready');
    return () => document.documentElement.classList.remove('js-ready');
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProductPortfolio />
        <CustomizationSection />
        <WhyChooseUs />
        <ExportServices />
        <ExportProcess />
        <SustainabilitySection />
        <VisionSection />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
