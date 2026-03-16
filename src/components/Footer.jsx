import React from 'react';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#101c08] pt-24 pb-8 text-white relative">
      <div className="absolute inset-0 dot-grid opacity-[0.02]"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 mb-20">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col items-start pr-8">
            <a href="#" className="font-serif text-3xl text-cream mb-6 tracking-wide">
              Mannoor Farm Stays
            </a>
            <p className="font-sans font-light text-white/60 text-sm leading-relaxed mb-8 max-w-xs">
              A peaceful plantation stay in the lush hills of Kerala. Reconnect with nature and discover authentic local hospitality.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300"
                  aria-label="Social Link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="flex flex-col md:items-center">
            <div>
              <h4 className="font-sans font-medium uppercase tracking-[0.2em] text-xs text-white/40 mb-8 block">
                Quick Links
              </h4>
              <ul className="space-y-4">
                {['Home', 'About', 'Rooms', 'Gallery', 'Reviews', 'Contact'].map((link) => (
                  <li key={link}>
                    <a 
                      href={`#${link.toLowerCase()}`}
                      className="font-sans font-light  text-cream/70 hover:text-gold transition-colors block w-max"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col items-start md:items-end md:text-right">
            <div>
               <h4 className="font-sans font-medium uppercase tracking-[0.2em] text-xs text-white/40 mb-8 block">
                Contact & Info
              </h4>
              <address className="not-italic font-sans font-light text-white/70 text-sm leading-relaxed mb-6">
                Vayanasala Rd, <br/>
                Kunchithanny, Kerala 685565 <br/>
                India
              </address>
              
              <div className="mb-6 font-sans font-light text-white/70 text-sm">
                <a href="tel:+919876543210" className="hover:text-gold transition-colors block mb-1">
                  +91 98765 43210
                </a>
                <a href="mailto:hello@mannoorfarm.com" className="hover:text-gold transition-colors block">
                  hello@mannoorfarm.com
                </a>
              </div>

              <div className="flex items-center gap-2 md:justify-end text-xs font-sans text-white/50 border border-white/10 px-4 py-2 rounded-full mt-2 w-max">
                <span className="text-gold">⭐</span> 4.8 Rating on Google
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-white/40 uppercase tracking-widest">
          <p>© 2025 Mannoor Farm Stays · Kunchithanny, Kerala</p>
          <p>Designed with <span className="text-gold">♥</span> for nature</p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
