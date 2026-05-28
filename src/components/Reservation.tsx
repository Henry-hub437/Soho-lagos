import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import heroImage from '../assets/images/hero_restaurant_1779985275344.png';

export default function Reservation() {
  return (
    <section id="reservations" className="py-24 bg-brand-cream border-t border-black/5 relative">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Background" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-brand-cream/90"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#FDFBF7] p-8 md:p-14 border border-black/10 shadow-xl max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <span className="text-[10px] text-brand-gold uppercase tracking-[0.3em] font-bold mb-4 block">
              Reservations
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-black mb-6">
              Book a Table
            </h2>
            <div className="h-px w-16 bg-brand-gold/50 mx-auto mb-6"></div>
            <p className="text-brand-black/70 font-sans text-sm leading-relaxed max-w-md mx-auto">
              Skip the wait and reserve your experience instantly.<br className="hidden md:block" /> Connect with our team directly to secure your spot at Lekki's premier culinary destination.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
            <a 
              href="https://wa.me/2349168566725" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white font-sans uppercase tracking-[0.2em] text-[10px] hover:bg-[#128C7E] transition-all font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <a 
              href="tel:09168566725" 
              className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-brand-black text-white font-sans uppercase tracking-[0.2em] text-[10px] hover:bg-brand-gold hover:text-brand-black transition-all font-bold"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
          
          <div className="mt-8 pt-8 border-t border-black/5">
            <a href="https://reisty.com" target="_blank" rel="noopener noreferrer" className="font-sans text-[9px] font-bold tracking-[0.2em] uppercase text-brand-gold hover:text-brand-black transition-colors border-b border-brand-gold hover:border-brand-black pb-0.5">
              Or Book with Reisty
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
