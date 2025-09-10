import React from 'react';
import Hero from '../components/landing/Hero';
import Services from '../components/landing/Services';
import Benefits from '../components/landing/Benefits';
import Testimonials from '../components/landing/Testimonials';
import About from '../components/landing/About';
import Contact from '../components/landing/Contact';
import Footer from '../components/landing/Footer';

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