import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Menu from './sections/Menu';
import Atmosphere from './sections/Atmosphere';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Atmosphere />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
