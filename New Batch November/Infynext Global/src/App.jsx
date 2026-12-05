import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import FeaturedProduct from './components/FeaturedProduct.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import ProductInformation from './components/ProductInformation.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import BackToTop from './components/BackToTop.jsx';
import './App.css';

export default function App() {
  // Honours a #section deep link once the sections have rendered.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const timer = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <FeaturedProduct />
        <WhyChooseUs />
        <ProductInformation />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <CartDrawer />
      <BackToTop />
    </div>
  );
}
