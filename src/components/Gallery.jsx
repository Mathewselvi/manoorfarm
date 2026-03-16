import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const cells = [
  { id: 1, image: "https://lh3.googleusercontent.com/p/AF1QipMfCV6WCGCpPOnsFXYkNcOgqXLeLW2Dz5HVl3SJ=s1360-w1360-h1020-rw", label: "Plantation Views", span: "col-span-1 md:col-span-2 row-span-2" },
  { id: 2, image: "https://lh3.googleusercontent.com/p/AF1QipNWnLBPkFT1o_KPjAWiKihJl35E0U-IcXnDnY9j=s1360-w1360-h1020-rw", label: "Family Rooms", span: "col-span-1 row-span-1" },
  { id: 3, image: "https://lh3.googleusercontent.com/p/AF1QipMJhgF6K-rUTZ2rIEX5nDED7gZTvNe6Q1tH342v=s1360-w1360-h1020-rw", label: "Farm Walks", span: "col-span-1 row-span-1" },
  { id: 4, image: "https://lh3.googleusercontent.com/p/AF1QipMCkMkl30xmjOWjOmItWcDq030C-eS_H358dG68=s1360-w1360-h1020-rw", label: "Morning Light", span: "col-span-1 md:col-span-2 row-span-2" },
  { id: 5, image: "https://lh3.googleusercontent.com/p/AF1QipMnQBFgUcp-zW_-_9lxpHRYYkSXH9jOsjBKuJcG=s1360-w1360-h1020-rw", label: "Spice Garden", span: "col-span-1 row-span-1" },
  { id: 6, image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepnzL7kNgpKV6Oh2PRoaLjHEAuA89fxW2D5hmxq2Ls4risvIPSLdE_i93n1-ZRgw3rwoH4i6w7oMJ7J-jy2iU2EeBWnVvFZ_El-iJMbp97JxEVe5xZreAVbsyFxr5eT3L_1Unyc=s1360-w1360-h1020-rw", label: "Kerala Cuisine", span: "col-span-1 row-span-1" },
  { id: 7, image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwequmZyXfYUsUBhgm75ZMrutfSec7tkLt1Ma-BCvp6ZpRrxRWCO6uV9GUfaGtIbuEV6yz28KBk72N3RyNN7aQJeWKee8roW1dVEi9Qsi14Oe4zjoPIEJfq4f8BPfqEvTTQwBzl0R=s1360-w1360-h1020-rw", label: "Traditional Architecture", span: "col-span-1 md:col-span-2 row-span-1" },
  { id: 8, image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwer0HFlSPT3bcR5FwSO2SrPGAfCMwYJDmraXewNihEPGaFQKjOXdTUtW0RoP5Rf5CPb5cXql1hDUQ9fhDGGDOILY_GPgZ3iSoIxCMqWBfQUg1-OzIXyPR4H6398lOtCefCpg3MgHIS3S4wxp=s1360-w1360-h1020-rw", label: "Serene Atmosphere", span: "col-span-1 md:col-span-2 row-span-1" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="py-32 bg-green-dark relative">
      <div 
        className="absolute inset-0 bg-cover bg-fixed bg-center"
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/p/AF1QipMfCV6WCGCpPOnsFXYkNcOgqXLeLW2Dz5HVl3SJ=s1360-w1360-h1020-rw')" }}
      ></div>
      <div className="absolute inset-0 bg-green-dark/80 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-green-dark via-transparent to-green-dark"></div>
      <div className="absolute inset-0 dot-grid opacity-[0.03]"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 block">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 block">
          <div>
            <span className="text-tiny-caps text-gold font-semibold tracking-[0.2em] mb-4 block">
              The Farm in Every Light
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white">
              A Visual Journey <br/> Through Mannoor
            </h2>
          </div>
          <div className="h-[2px] w-24 bg-gold/50 hidden md:block mb-4"></div>
        </div>

        {/* Reusable mapping for true grid gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[250px] gap-4 block">
          {cells.map((cell, idx) => (
            <motion.div 
              key={cell.id}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 * idx }}
              className={`relative rounded-sm overflow-hidden cursor-pointer group ${cell.span}`}
              onClick={() => setSelectedImage(cell)}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${cell.image}')` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>
              <div className="absolute bottom-6 left-6 translate-y-2 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="font-serif text-xl md:text-2xl text-white drop-shadow-md">{cell.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6 md:p-12 block"
            onClick={() => setSelectedImage(null)}
          >
             <button 
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              Close (ESC)
            </button>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`relative w-full max-w-5xl aspect-video rounded-sm overflow-hidden bg-black/50`}
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedImage.image} alt={selectedImage.label} className="w-full h-full object-contain md:object-cover" />
               <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                  <h3 className="font-serif text-4xl text-white">{selectedImage.label}</h3>
                  <p className="text-white/80 font-sans mt-2">A beautiful moment captured at Mannoor Farm Stays.</p>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Gallery;
