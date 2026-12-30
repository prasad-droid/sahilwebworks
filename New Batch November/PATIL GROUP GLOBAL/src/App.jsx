import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import AboutUs from "./components/AboutUs.jsx";
import BusinessDivisions from "./components/BusinessDivisions.jsx";
import AgriculturalProducts from "./components/AgriculturalProducts.jsx";
import EngineeringProducts from "./components/EngineeringProducts.jsx";
import Handicrafts from "./components/Handicrafts.jsx";
import YogaWellness from "./components/YogaWellness.jsx";
import ProfessionalConsulting from "./components/ProfessionalConsulting.jsx";
import ExportImport from "./components/ExportImport.jsx";
import MissionVision from "./components/MissionVision.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import InternationalBuyers from "./components/InternationalBuyers.jsx";
import RFQForm from "./components/RFQForm.jsx";
import Gallery from "./components/Gallery.jsx";
import FAQ from "./components/FAQ.jsx";
import ContactUs from "./components/ContactUs.jsx";
import PrivacyPolicy from "./components/PrivacyPolicy.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <BusinessDivisions />
        <AgriculturalProducts />
        <EngineeringProducts />
        <Handicrafts />
        <YogaWellness />
        <ProfessionalConsulting />
        <ExportImport />
        <MissionVision />
        <WhyChooseUs />
        <InternationalBuyers />
        <RFQForm />
        <Gallery />
        <FAQ />
        <ContactUs />
        <PrivacyPolicy />
      </main>
      <Footer />
      <a
        href="https://wa.me/919370525079"
        className="wa-float"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with PATIL GROUP GLOBAL on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4.6 29l7.3-1.9a11.8 11.8 0 0 0 4.1.7C22.6 27.8 28 22.5 28 15.9S22.6 3 16 3zm5.9 16.9c-.2.6-1.4 1.2-2 1.3-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-5-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5l.9 2.2c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1z" />
        </svg>
      </a>
    </>
  );
}
