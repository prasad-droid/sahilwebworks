import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Products from './components/Products.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Services from './components/Services.jsx';
import VisionAmbition from './components/VisionAmbition.jsx';
import GlobalBuyers from './components/GlobalBuyers.jsx';
import QualityCommitment from './components/QualityCommitment.jsx';
import TradeProcess from './components/TradeProcess.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';

import { useScrollReveal } from './hooks/useScrollReveal.js';

import './styles/navbar.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/products.css';
import './styles/whyChooseUs.css';
import './styles/services.css';
import './styles/visionAmbition.css';
import './styles/globalBuyers.css';
import './styles/qualityCommitment.css';
import './styles/tradeProcess.css';
import './styles/testimonials.css';
import './styles/faq.css';
import './styles/contact.css';
import './styles/footer.css';
import './styles/backToTop.css';

export default function App() {
  useScrollReveal();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Products />
        <Services />
        <WhyChooseUs />
        <VisionAmbition />
        <GlobalBuyers />
        <QualityCommitment />
        <TradeProcess />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
