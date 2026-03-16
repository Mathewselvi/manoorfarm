import React from 'react';
import { motion } from 'framer-motion';
import { BedDouble, Mountain, UtensilsCrossed, Wifi, Heart } from 'lucide-react';

const features = [
  {
    icon: <BedDouble strokeWidth={1.5} />,
    title: "Comfortable Family Rooms",
    desc: "Spacious, clean rooms with plantation views and all essentials."
  },
  {
    icon: <Mountain strokeWidth={1.5} />,
    title: "Scenic Plantation Views",
    desc: "Wake up to misty hills and rows of tea and spice plants."
  },
  {
    icon: <UtensilsCrossed strokeWidth={1.5} />,
    title: "Homemade Kerala Food",
    desc: "Authentic breakfast and meals prepared fresh by your hosts."
  },
  {
    icon: <Wifi strokeWidth={1.5} />,
    title: "Work & Relax Friendly",
    desc: "Quiet environment and stable connectivity for remote workers."
  },
  {
    icon: <Heart strokeWidth={1.5} />,
    title: "Warm Local Hospitality",
    desc: "Hosts who treat every guest like family."
  }
];

const Features = () => {
  return (
    <section id="rooms" className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-tiny-caps text-gold font-semibold tracking-[0.2em] mb-4 block"
          >
            Why Guests Love It
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-text"
          >
            Everything You Need, <br className="hidden md:block"/>
            <span className="italic text-gold">Nothing You Don't</span>
          </motion.h2>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group bg-white border border-text/5 rounded-[4px] p-8 transition-all duration-350 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:bg-gradient-to-b hover:from-green-dark hover:to-green-mid"
            >
              <div className="w-12 h-12 bg-cream-dark rounded-[12px] flex items-center justify-center text-green-light mb-6 transition-colors duration-350 group-hover:bg-white/10 group-hover:text-white">
                {item.icon}
              </div>
              <h3 className="font-serif text-2xl text-text mb-3 transition-colors duration-350 group-hover:text-white">
                {item.title}
              </h3>
              <p className="font-sans text-sm text-text-muted font-light leading-relaxed transition-colors duration-350 group-hover:text-white/80">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
