import Header from './components/Header';
import Hero from './components/Hero';
import BusinessCategories from './components/BusinessCategories';
import About from './components/About';
import AgriculturalProducts from './components/AgriculturalProducts';
import NonAgriculturalProducts from './components/NonAgriculturalProducts';
import VastuConsultancy from './components/VastuConsultancy';
import MidBrainActivation from './components/MidBrainActivation';
import QuantumSpeedReading from './components/QuantumSpeedReading';
import WhyChooseUs from './components/WhyChooseUs';
import GlobalReach from './components/GlobalReach';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import { useEffect } from 'react';
import './styles/global.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/categories.css';
import './styles/about.css';
import './styles/products.css';
import './styles/services.css';
import './styles/whychoose.css';
import './styles/globalreach.css';
import './styles/testimonials.css';
import './styles/contact.css';
import './styles/footer.css';
import './styles/whatsapp.css';
import './styles/backtotop.css';

function App() {
  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (hero) hero.classList.add('animate');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -80px 0px' },
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <BusinessCategories />
      <About />
      <AgriculturalProducts />
      <NonAgriculturalProducts />
      <VastuConsultancy />
      <MidBrainActivation />
      <QuantumSpeedReading />
      <WhyChooseUs />
      <GlobalReach />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}

export default App;
