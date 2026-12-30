/* ========================================
   App.jsx - Main Application Component
   ======================================== */

import { useState, useEffect } from 'react';

// Components
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProductSection from './components/ProductSection';
import QuotationSection from './components/QuotationSection';
import SampleRequest from './components/SampleRequest';
import ServicesSection from './components/ServicesSection';
import QualitySection from './components/QualitySection';
import GlobalMarkets from './components/GlobalMarkets';
import SupplierRegistration from './components/SupplierRegistration';
import TrademarkSection from './components/TrademarkSection';
import PaymentQRSection from './components/PaymentQRSection';
import GovernmentResources from './components/GovernmentResources';
import VideoGallery from './components/VideoGallery';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// Styles
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/products.css';
import './styles/modal.css';
import './styles/quotation.css';
import './styles/sample.css';
import './styles/services.css';
import './styles/quality.css';
import './styles/global-markets.css';
import './styles/supplier.css';
import './styles/trademark.css';
import './styles/payment-qr.css';
import './styles/video-gallery.css';
import './styles/testimonials.css';
import './styles/contact.css';
import './styles/footer.css';

// Intersection Observer for reveal animations
const useReveal = (ref) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [ref]);

  return isVisible;
};

const App = () => {
  return (
    <div className="app">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ProductSection />
        <QuotationSection />
        <SampleRequest />
        <ServicesSection />
        <QualitySection />
        <GlobalMarkets />
        <SupplierRegistration />
        <TrademarkSection />
        <PaymentQRSection />
        <GovernmentResources />
        <VideoGallery />
        <Testimonials />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;