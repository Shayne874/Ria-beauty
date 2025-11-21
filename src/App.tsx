import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Gallery from './components/Gallery';
import SpecialOffers from './components/SpecialOffers';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Services />
      <WhyChoose />
      <Testimonials />
      <Location />
      <Gallery />
      <SpecialOffers />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
