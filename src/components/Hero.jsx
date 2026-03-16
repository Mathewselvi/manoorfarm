import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-start overflow-hidden bg-green-dark">
      {/* Background Layers */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/p/AF1QipPXdmzxTjqHrNCGt739AZ0ZmzajuWgX3LPfEtbL=s1360-w1360-h1020-rw')" }}
      ></div>
      {/* Dark overlays to maintain text readability and premium look */}
      <div className="absolute inset-0 bg-green-dark/40 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-green-dark via-transparent to-transparent"></div>
      
      {/* Texture Layer */}
      <div className="absolute inset-0 dot-grid opacity-[0.06]"></div>
      
      {/* Floating Orbs */}
      <div className="absolute top-[20%] right-[10%] w-96 h-96 bg-green-light rounded-full blur-[120px] opacity-40 animate-orb-float"></div>
      <div className="absolute bottom-[10%] left-[20%] w-80 h-80 bg-gold rounded-full blur-[100px] opacity-20 animate-orb-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[40%] right-[30%] w-64 h-64 bg-green-pale rounded-full blur-[90px] opacity-10 animate-orb-float" style={{ animationDelay: '4s' }}></div>

      {/* SVG Silhouette Layer (Subtle) */}
      <div className="absolute bottom-0 left-0 w-full h-[40%] opacity-[0.12] pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-green-dark">
          {/* Abstract leaf shapes / plantation rows */}
          <path d="M0,100 Q20,60 40,80 T100,60 L100,100 Z" fill="currentColor" opacity="0.5" />
          <path d="M0,100 Q30,40 60,70 T100,30 L100,100 Z" fill="currentColor" opacity="0.3" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full mt-16 md:mt-0">
        <motion.div 
          className="max-w-2xl"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants} className="text-tiny-caps text-gold mb-6 tracking-[0.2em] font-medium">
            ✦ Kunchithanny, Munnar, Kerala ✦
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="font-serif text-5xl md:text-6xl lg:text-[5.5rem] leading-[1.1] text-white font-light tracking-tight mb-8"
          >
            Experience Peaceful <br /> Farm Living in the <br /> 
            <span className="italic text-gold">Heart of Munnar</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="text-white/72 font-sans font-light text-lg md:text-[1.05rem] leading-relaxed max-w-lg mb-10"
          >
            Mannoor Farm Stays offers a serene plantation stay surrounded by nature, fresh air, and authentic Kerala hospitality.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#book" 
              className="group inline-flex items-center justify-center bg-gold text-white px-8 py-4 text-sm tracking-widest uppercase font-medium rounded-[2px] transition-all duration-300 hover:bg-brown hover:shadow-lg hover:-translate-y-1"
            >
              Book Your Stay
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a 
              href="#rooms" 
              className="inline-flex items-center justify-center border border-white/30 text-white px-8 py-4 text-sm tracking-widest uppercase font-medium rounded-[2px] transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:border-white/60"
            >
              Explore Rooms
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Status / Social Proof */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 right-6 md:right-12 hidden md:flex items-center gap-6 text-white/80 text-sm font-light backdrop-blur-md bg-white/5 px-6 py-3 rounded-full border border-white/10"
      >
        <span className="flex items-center gap-2"><span className="text-gold">★</span> 4.8 Google Rating</span>
        <span className="w-1 h-1 rounded-full bg-white/30"></span>
        <span>50+ Happy Guests</span>
        <span className="w-1 h-1 rounded-full bg-white/30"></span>
        <span>3 Acres Plantation</span>
      </motion.div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <span className="text-white/50 text-[10px] uppercase tracking-[0.2em] mb-3">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            className="w-full h-1/2 bg-gold absolute top-0"
            animate={{ 
              top: ['-50%', '100%'],
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "linear" 
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
