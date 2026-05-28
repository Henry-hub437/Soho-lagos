import { motion } from 'motion/react';
import heroImage from '../assets/images/hero_restaurant_1779985275344.png';
import { AuroraBackground } from './AuroraBackground';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <AuroraBackground className="absolute inset-0 w-full h-full z-0" showRadialGradient={false}>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 mix-blend-overlay"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/95 via-brand-black/80 to-brand-black/95" />
      </AuroraBackground>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold mb-6 block">
            Welcome to
          </span>
          <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] text-white mb-6">
            SOHO LAGOS <br className="hidden md:block" />
            <span className="text-brand-gold">LEKKI</span>
          </h1>
          <p className="text-sm md:text-base text-white/80 font-sans max-w-xl mx-auto mb-10 font-light leading-relaxed">
            An exquisite culinary experience fusing local Nigerian vibrance with premium international fine dining.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#reservations" 
              className="px-8 py-3 bg-brand-gold text-white font-sans uppercase tracking-[0.2em] text-[10px] hover:bg-opacity-90 font-bold transition-all w-full sm:w-auto text-center"
            >
              Reserve a Table
            </a>
            <a 
              href="#menu" 
              className="px-8 py-3 border border-white text-white font-sans uppercase tracking-[0.2em] text-[10px] hover:bg-white hover:text-brand-black transition-all font-bold w-full sm:w-auto text-center"
            >
              Explore Menu
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-white/50 text-xs font-sans tracking-widest uppercase mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-white/30 truncate relative">
          <motion.div 
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-brand-gold absolute left-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
