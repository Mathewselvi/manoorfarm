import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin } from 'lucide-react';

const CTA = () => {
  return (
    <section id="book" className="relative py-40 overflow-hidden bg-green-dark">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/p/AF1QipPXdmzxTjqHrNCGt739AZ0ZmzajuWgX3LPfEtbL=s1360-w1360-h1020-rw')" }}
      ></div>
      {/* Dark overlays to maintain text readability and premium look */}
      <div className="absolute inset-0 bg-green-dark/70 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-green-dark via-green-dark/40 to-transparent"></div>
      
      {/* Texture Layer */}
      <div className="absolute inset-0 dot-grid opacity-[0.05]"></div>
      
      {/* Blurred Gold Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      <div className="absolute top-[80%] -right-10 w-[300px] h-[300px] bg-green-light rounded-full blur-[100px] opacity-20 pointer-events-none"></div>

      {/* Floating Leafs (Abstract) */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-gold">
          <path d="M-10,110 Q40,30 110,-10" stroke="currentColor" strokeWidth="0.2" fill="none" />
          <path d="M-10,120 Q60,40 120,-10" stroke="currentColor" strokeWidth="0.1" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <span className="text-tiny-caps text-gold font-semibold tracking-[0.2em] mb-6 block">
            Your Escape Awaits
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-[4rem] leading-tight mb-8">
            Plan Your Peaceful <br className="hidden md:block"/>
            <span className="italic text-gold">Escape to the Hills</span>
          </h2>
          <p className="font-sans font-light text-xl text-white/70 mb-14 max-w-2xl mx-auto leading-relaxed">
            Limited rooms available. Book early to secure your stay at Mannoor Farm Stays and experience the authentic charm of Kerala.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a 
              href="tel:+919876543210" 
              className="inline-flex items-center justify-center bg-gold text-white px-8 py-4 text-sm tracking-widest uppercase font-medium rounded-[2px] w-full sm:w-auto transition-all duration-300 hover:bg-brown hover:shadow-xl hover:-translate-y-1"
            >
              <Phone size={18} className="mr-3" /> Call Now
            </a>
            <a 
              href="https://goo.gl/maps/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-white/30 text-white px-8 py-4 text-sm tracking-widest uppercase font-medium rounded-[2px] w-full sm:w-auto transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:border-white/60"
            >
              <MapPin size={18} className="mr-3" /> View Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
