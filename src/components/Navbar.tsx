import { Phone, MapPin, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-cream py-4 shadow-sm' : 'bg-brand-cream py-6 border-b border-black/5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#" className="font-serif text-2xl font-bold tracking-tighter text-brand-black">
              SOHO<span className="text-brand-gold">LAGOS</span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-brand-black/60 hover:text-brand-gold transition-colors font-sans text-[10px] tracking-widest uppercase font-semibold"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-6 ml-4">
              <a href="tel:09168566725" className="text-xs font-semibold hover:text-brand-gold tracking-tight text-brand-black">
                0916 856 6725
              </a>
              <a href="#reservations" className="bg-brand-gold text-white px-6 py-2.5 text-[10px] uppercase tracking-widest font-bold hover:bg-opacity-90 transition-all">
                Reserve
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-black p-2"
            >
              <div className="space-y-1.5">
                <span className={`block w-6 h-0.5 bg-brand-gold transform transition duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-brand-gold transition duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-brand-gold transform transition duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-cream border-t border-black/5"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-3 text-[10px] font-bold text-brand-black hover:text-brand-gold font-sans uppercase tracking-[0.2em] border-b border-black/5"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-6 pt-4 flex flex-col gap-4 px-3">
                 <a href="tel:09168566725" className="text-brand-black font-semibold tracking-tight text-sm">
                   Call: 0916 856 6725
                 </a>
                 <a href="#reservations" className="block w-full text-center px-6 py-3 bg-brand-gold text-white font-sans uppercase tracking-[0.2em] font-bold text-[10px]">
                   Reserve a Table
                 </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
