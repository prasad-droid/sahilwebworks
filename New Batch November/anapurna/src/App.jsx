import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ProductShowcase from './components/ProductShowcase.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import TargetAudience from './components/TargetAudience.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import TestimonialsSection from './components/TestimonialsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        मुख्य मजकूरावर जा / Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProductShowcase />
        <WhyChooseUs />
        <TargetAudience />
        <HowItWorks />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
