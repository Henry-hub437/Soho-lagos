import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <h3 className="font-serif text-3xl font-bold tracking-tighter text-white mb-2">
              SOHO<span className="text-brand-gold">LAGOS</span>
            </h3>
            <p className="text-[9px] tracking-[0.3em] font-sans text-brand-gold uppercase mb-6 font-bold">Lekki Phase 1</p>
            <p className="font-serif italic text-white/50 text-sm leading-relaxed">
              Experience the pinnacle of fine dining and expertly crafted cocktails in the heart of Lekki.
            </p>
          </div>
          
          <div>
            <h4 className="font-sans uppercase tracking-[0.2em] text-[9px] font-bold text-white mb-6">Explore</h4>
            <ul className="space-y-3 font-sans font-light text-[10px] uppercase tracking-widest text-white/60">
              <li><a href="#about" className="hover:text-brand-gold transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-brand-gold transition-colors">Menu</a></li>
              <li><a href="#reservations" className="hover:text-brand-gold transition-colors">Reservations</a></li>
              <li><a href="#gallery" className="hover:text-brand-gold transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans uppercase tracking-[0.2em] text-[9px] font-bold text-white mb-6">Contact</h4>
            <ul className="space-y-3 font-sans font-light text-[10px] uppercase tracking-widest text-white/60">
              <li>6A Ogbunike St, Eti-Osa</li>
              <li>Lekki 105102, Lagos</li>
              <li className="pt-2"><a href="tel:09168566725" className="hover:text-brand-gold transition-colors text-white">0916 856 6725</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans uppercase tracking-[0.2em] text-[9px] font-bold text-white mb-6">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-brand-gold hover:text-brand-black hover:border-brand-gold transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-brand-gold hover:text-brand-black hover:border-brand-gold transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-brand-gold hover:text-brand-black hover:border-brand-gold transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans font-semibold text-[9px] uppercase tracking-widest text-white/40">
            &copy; {new Date().getFullYear()} SOHO Lagos Lekki. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans font-semibold text-[9px] uppercase tracking-widest text-brand-gold">
            <span>₦30,000 – 40,000 PER PERSON</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
