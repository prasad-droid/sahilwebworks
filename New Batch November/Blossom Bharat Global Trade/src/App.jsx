import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Industries from './components/Industries';
import Services from './components/Services';
import Quality from './components/Quality';
import Credentials from './components/Credentials';
import WhyUs from './components/WhyUs';
import GlobalReach from './components/GlobalReach';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Industries />
        <Services />
        <Quality />
        <Credentials />
        <WhyUs />
        <GlobalReach />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
