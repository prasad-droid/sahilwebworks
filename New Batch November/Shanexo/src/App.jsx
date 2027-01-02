import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Products from './components/Products.jsx';
import Channels from './components/Channels.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFab from './components/WhatsAppFab.jsx';

export default function App() {
  // Product selected via an "Enquire About This Product" button
  const [enquiryProduct, setEnquiryProduct] = useState('');

  const handleEnquire = (product) => {
    setEnquiryProduct(product);
    const target = document.getElementById('contact');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Reveal-on-scroll for elements marked with [data-reveal]
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero onEnquire={handleEnquire} />
        <About />
        <Products onEnquire={handleEnquire} />
        <Channels />
        <WhyChoose />
        <Contact enquiryProduct={enquiryProduct} />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
