import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Features from '../components/Features';
import Gallery from '../components/Gallery';
import Reviews from '../components/Reviews';
import Location from '../components/Location';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <main className="bg-cream">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Reviews />
      <Location />
      <CTA />
      <Footer />
    </main>
  );
};

export default Home;
