import About from '@/components/landing/About';
import Benefits from '@/components/landing/Benefits';
import Contact from '@/components/landing/Contact';
import Footer from '@/components/landing/Footer';
import Hero from '@/components/landing/Hero';
import Services from '@/components/landing/Services';
import Testimonials from '@/components/landing/Testimonials';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Services />
      <Benefits />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

