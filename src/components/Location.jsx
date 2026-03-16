import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation2, Clock } from 'lucide-react';

const Location = () => {
  return (
    <section id="location" className="py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Map Presentation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 relative w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[4/3] rounded-md overflow-hidden bg-gradient-to-br from-green-light to-green-dark shadow-xl"
        >
          {/* Subtle map lines overlay (CSS generated) */}
           <div className="absolute inset-0 opacity-[0.1]" style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, white 1px, transparent 1px), radial-gradient(circle at 10% 80%, white 1px, transparent 1px), linear-gradient(90deg, transparent 49%, white 50%, transparent 51%), linear-gradient(0deg, transparent 49%, white 50%, transparent 51%)`,
            backgroundSize: '100px 100px, 60px 60px, 200px 200px, 200px 200px'
          }}></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {/* Pulsing Pin */}
            <div className="relative flex justify-center items-center mb-6 text-gold">
              <span className="absolute w-[80px] h-[80px] rounded-full bg-gold/20 animate-ping shadow-[0_0_20px_10px_rgba(184,147,90,0.2)]"></span>
              <span className="absolute w-[60px] h-[60px] rounded-full bg-gold/30 animate-pulse"></span>
              <MapPin size={40} className="relative z-10 fill-gold text-green-dark drop-shadow-md" />
            </div>
            
            <h3 className="font-serif text-2xl text-white font-medium mb-1 drop-shadow-md">Mannoor Farm Stays</h3>
            <p className="text-white/80 font-sans text-sm font-light drop-shadow-md mb-8">Kunchithanny, Kerala 685565</p>

            <a 
              href="https://goo.gl/maps/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gold hover:bg-gold-light text-white text-xs uppercase tracking-widest rounded-sm transition-all duration-300 shadow-md flex items-center gap-2 hover:-translate-y-1"
            >
              <Navigation2 size={16} /> Open in Google Maps
            </a>
          </div>
        </motion.div>

        {/* Right Side: Information */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-5 flex flex-col items-start"
        >
          <span className="text-tiny-caps text-gold font-semibold tracking-[0.2em] mb-4">
            Find Us
          </span>
          <h2 className="font-serif text-4xl leading-tight text-text mb-8">
            Nestled in the Hills <br/> of Kunchithanny
          </h2>
          
          <div className="w-[50px] h-[2px] bg-gold mb-10"></div>
          
          <div className="flex items-start gap-4 mb-10">
            <span className="mt-1 flex-shrink-0 text-green-mid"><MapPin size={24} /></span>
            <p className="font-sans text-text-muted leading-relaxed">
              Vayanasala Rd, <br/>
              Kunchithanny, Munnar <br/>
              Kerala 685565
            </p>
          </div>

          <div className="flex flex-col gap-3 mb-10 w-full">
            {[
              { label: '25 km from Munnar Town' },
              { label: '110 km from Kochi Airport' },
              { label: '35 km from Marayoor' }
            ].map((chip, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-green-pale/50 border border-green-light/20 rounded-full px-5 py-3 text-sm text-text-muted">
                <span className="text-lg">🚗</span> 
                {chip.label}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-8 text-sm text-text-muted">
            <Clock size={18} className="text-gold" />
            <span>Open Daily · 24/7 Check-in Support</span>
          </div>

          <a 
            href="https://goo.gl/maps/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group font-sans text-sm font-medium uppercase tracking-widest text-green-dark inline-flex items-center gap-2 hover:text-gold transition-colors"
          >
            Get Directions <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default Location;
