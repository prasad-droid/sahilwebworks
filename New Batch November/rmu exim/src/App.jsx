import { useEffect, useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Brochures from './components/Brochures';
import Services from './components/Services';
import Markets from './components/Markets';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import ProductModal from './components/ProductModal';
import './App.css';

function App() {
  const [activeProduct, setActiveProduct] = useState(null);
  const [enquiryList, setEnquiryList] = useState([]);

  const addToEnquiry = useCallback((product, quantity = '') => {
    setEnquiryList((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        // Update quantity if provided
        if (quantity && !existing.quantity) {
          return prev.map((p) => (p.id === product.id ? { ...p, quantity } : p));
        }
        return prev;
      }
      return [...prev, { id: product.id, name: product.name, quantity: quantity || '' }];
    });
  }, []);

  const removeFromEnquiry = useCallback((productId) => {
    setEnquiryList((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const updateEnquiryQty = useCallback((productId, quantity) => {
    setEnquiryList((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, quantity } : p))
    );
  }, []);

  const clearEnquiryList = useCallback(() => setEnquiryList([]), []);

  const openProduct = useCallback((product) => {
    setActiveProduct(product);
    document.body.classList.add('modal-open');
  }, []);

  const closeProduct = useCallback(() => {
    setActiveProduct(null);
    document.body.classList.remove('modal-open');
  }, []);

  const goToContact = useCallback((productName) => {
    const el = document.getElementById('contact');
    if (el) {
      const headerOffset = 90;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    if (productName) {
      window.setTimeout(() => {
        const select = document.getElementById('productInterest');
        if (select) {
          // If it's a select with known option, set it; otherwise set the custom field
          const options = Array.from(select.options).map((o) => o.value);
          if (options.includes(productName)) {
            select.value = productName;
          } else {
            select.value = 'Other / Multiple Products';
            const custom = document.getElementById('productInterestCustom');
            if (custom) {
              custom.value = productName;
              custom.dispatchEvent(new Event('input', { bubbles: true }));
            }
          }
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }, 350);
    }
  }, []);

  const handleEnquireProduct = useCallback(
    (product) => {
      addToEnquiry(product);
      closeProduct();
      goToContact(product.name);
    },
    [addToEnquiry, closeProduct, goToContact]
  );

  // Scroll reveal
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Re-observe when DOM changes (e.g. product filter)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    const observe = () => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => observer.observe(el));
    };
    observe();
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Products
          onViewProduct={openProduct}
          onEnquireProduct={handleEnquireProduct}
          onAddToEnquiry={addToEnquiry}
          enquiryList={enquiryList}
        />
        <Brochures />
        <Services />
        <Markets />
        <WhyChooseUs />
        <Testimonials />
        <Contact
          enquiryList={enquiryList}
          onRemoveFromEnquiry={removeFromEnquiry}
          onUpdateQty={updateEnquiryQty}
          onClearEnquiryList={clearEnquiryList}
        />
      </main>
      <Footer />
      <WhatsAppFloat />
      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={closeProduct}
          onEnquire={handleEnquireProduct}
          onAddToEnquiry={addToEnquiry}
          isInEnquiry={!!enquiryList.find((p) => p.id === activeProduct.id)}
        />
      )}
    </div>
  );
}

export default App;
