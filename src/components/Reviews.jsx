import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const reviewsData = [
  {
    quote: "Excellent rooms for family stays, scenic location and great service.",
    author: "Almas Mohammed",
  },
  {
    quote: "Enjoyed tasty homemade breakfast both days, prepared by the hosts.",
    author: "S N",
  },
  {
    quote: "Food is amazing, comfortable and peaceful place to rest and work.",
    author: "Vijay Shenthil PKM",
  }
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isHovered]);

  return (
    <section id="reviews" className="py-32 bg-white relative">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-tiny-caps text-gold font-semibold tracking-[0.2em] mb-4 block">
            Guest Stories
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text mb-6">
            Words From Those <br className="hidden md:block"/> Who've Stayed
          </h2>
          
          <div className="inline-flex items-center justify-center space-x-2 bg-cream-dark px-6 py-2 rounded-full mb-20 border border-gold/20">
            <span className="text-gold">⭐</span>
            <span className="text-sm font-sans font-medium text-text">4.8 on Google</span>
            <span className="w-1 h-1 rounded-full bg-text-muted"></span>
            <span className="text-sm font-sans text-text-muted">30+ Reviews</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div 
          className="relative min-h-[300px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-cream border border-text/5 rounded-md shadow-[0_20px_40px_-20px_rgba(0,0,0,0.05)] w-full max-w-3xl mx-auto"
            >
              <span className="font-serif text-gold text-7xl leading-none -mt-4 mb-2">"</span>
              <p className="font-serif italic text-2xl md:text-3xl text-text-muted text-center leading-relaxed max-w-2xl mb-12">
                {reviewsData[currentIndex].quote}
              </p>
              
              <div className="flex flex-col items-center">
                <span className="font-sans font-bold text-lg text-text mb-2">
                  {reviewsData[currentIndex].author}
                </span>
                <div className="flex text-gold mb-2">
                  {'★★★★★'.split('').map((star, i) => (
                    <span key={i}>{star}</span>
                  ))}
                </div>
                <span className="text-[10px] uppercase font-sans tracking-widest text-text-muted/60">
                  via Google Reviews
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center space-x-4 mt-8">
          {reviewsData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'bg-gold w-8' : 'bg-gold/30 hover:bg-gold/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Reviews;
