import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Technology from './components/Technology';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Locations from './components/Locations';
import CTAFooter from './components/CTAFooter';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Technology />
        <Services />
        <Testimonials />
        <Locations />
      </main>
      <CTAFooter />
      <WhatsAppFloat />
    </>
  );
}

export default App;
