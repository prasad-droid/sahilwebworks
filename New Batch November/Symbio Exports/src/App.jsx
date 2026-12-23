import { useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProductShowcase from "./components/ProductShowcase";
import ExportServices from "./components/ExportServices";
import WhyChooseUs from "./components/WhyChooseUs";
import GlobalMarkets from "./components/GlobalMarkets";
import QualitySection from "./components/QualitySection";
import ExportProcess from "./components/ExportProcess";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/products.css";
import "./styles/services.css";
import "./styles/markets.css";
import "./styles/contact.css";
import "./styles/footer.css";

const App = () => {
  // Scroll-reveal: activate elements with the `.reveal` class as they enter view.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealAll = () => {
      document
        .querySelectorAll(".reveal")
        .forEach((el) => el.classList.add("active"));
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      if (!el.classList.contains("active")) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Symbio Exportss",
            "url": "https://symbioexportss.com",
            "logo": "https://symbioexportss.com/images/logo.svg",
            "description": "India-based export business specializing in dehydrated onion flakes, onion powder, garlic flakes, and garlic powder for international buyers.",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Sangmeshwer",
              "addressLocality": "Konkan",
              "addressCountry": "IN"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-9076397946",
              "contactType": "customer service",
              "availableLanguage": ["English", "Hindi"]
            },
            "sameAs": []
          }),
        }}
      />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProductShowcase />
      <ExportServices />
      <WhyChooseUs />
      <GlobalMarkets />
      <QualitySection />
      <ExportProcess />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default App;
