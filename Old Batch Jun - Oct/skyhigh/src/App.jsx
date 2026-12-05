import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustHighlights from './components/TrustHighlights';
import CurrencySection from './components/CurrencySection';
import About from './components/About';
import CompanyValues from './components/CompanyValues';
import Products from './components/Products';
import ExportProcess from './components/ExportProcess';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import InquiryCTA from './components/InquiryCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import { LanguageProvider } from './context/LanguageContext';
import { CurrencyProvider } from './context/CurrencyContext';
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/company.css';
import './styles/products.css';
import './styles/inquiry.css';
import './styles/contact.css';
import './styles/footer.css';

function App() {
  return (
    <LanguageProvider>
      <CurrencyProvider>
        <>
          <Navbar />
          <Hero />
          <TrustHighlights />
          <CurrencySection />
          <About />
          <CompanyValues />
          <Products />
          <ExportProcess />
          <WhyChooseUs />
          <Testimonials />
          <InquiryCTA />
          <Contact />
          <Footer />
          <WhatsAppButton />
          <BackToTop />
        </>
      </CurrencyProvider>
    </LanguageProvider>
  );
}

export default App;
