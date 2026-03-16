import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        
        {/* Left Side: Image Composition */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative aspect-[3/4] rounded-sm overflow-hidden bg-cream-dark mx-auto w-full max-w-md md:max-w-full"
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/p/AF1QipPXdmzxTjqHrNCGt739AZ0ZmzajuWgX3LPfEtbL=s1360-w1360-h1020-rw')" }}
          ></div>
          <div className="absolute inset-0 dot-grid opacity-[0.04]"></div>

          {/* Top-left Accent */}
          <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-gold/60"></div>

          {/* Bottom-right Badge */}
          <div className="absolute bottom-6 right-6 bg-gold text-white px-6 py-4 rounded-sm shadow-xl flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest opacity-90 mb-1">Est. 2020</span>
            <span className="font-serif text-lg tracking-wide">Mannoor Farm</span>
          </div>
        </motion.div>

        {/* Right Side: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col items-start"
        >
          <span className="text-tiny-caps text-gold font-semibold tracking-[0.2em] mb-4">
            Our Story
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text leading-tight mb-8">
            A Quiet Corner of Kerala, <br className="hidden md:block"/>
            Far from the Rush
          </h2>
          
          <div className="w-[50px] h-[2px] bg-gold mb-12"></div>
          
          <p className="font-sans font-light text-[1.05rem] text-text-muted leading-[1.85] mb-6">
            Nestled amid the misty hills of Kunchithanny, Mannoor Farm Stays originated from a deep-rooted love for Kerala's lush plantation life. Our property invites you to slow down, breathe the crisp mountain air, and reconnect with nature in an unspoiled sanctuary.
          </p>
          <p className="font-sans font-light text-[1.05rem] text-text-muted leading-[1.85] mb-10">
            We take pride in offering a homely atmosphere. Whether it’s starting your day with our authentic, homemade Kerala breakfast or taking quiet walks along our spice trails, every moment here is curated for peace and rejuvenation.
          </p>

          {/* Mini Feature List */}
          <div className="flex flex-wrap gap-3">
            {['Plantation Walks', 'Farm-fresh Meals', 'Family Rooms', 'Work-friendly'].map((feature, i) => (
              <span 
                key={i} 
                className="text-[11px] uppercase tracking-widest text-text-muted bg-cream-dark px-4 py-2 rounded-full border border-gold/10"
              >
                {feature}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
