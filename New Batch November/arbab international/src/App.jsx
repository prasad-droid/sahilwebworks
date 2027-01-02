import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutUs from './components/AboutUs.jsx';
import BusinessVerticals from './components/BusinessVerticals.jsx';
import AgriculturalProducts from './components/AgriculturalProducts.jsx';
import FashionJewellery from './components/FashionJewellery.jsx';
import HomeDecor from './components/HomeDecor.jsx';
import GlobalSourcing from './components/GlobalSourcing.jsx';
import Experience from './components/Experience.jsx';
import MissionVision from './components/MissionVision.jsx';
import CoreValues from './components/CoreValues.jsx';
import MarketApproach from './components/MarketApproach.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Commitment from './components/Commitment.jsx';
import BuyerEnquiry from './components/BuyerEnquiry.jsx';
import ContactUs from './components/ContactUs.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <BusinessVerticals />
        <AgriculturalProducts />
        <FashionJewellery />
        <HomeDecor />
        <GlobalSourcing />
        <Experience />
        <MissionVision />
        <CoreValues />
        <MarketApproach />
        <WhyChooseUs />
        <Commitment />
        <BuyerEnquiry />
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}
