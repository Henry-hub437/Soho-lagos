import { motion } from 'motion/react';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function LocationMap() {
  return (
    <section id="contact" className="bg-brand-cream border-t border-black/5">
      <div className="flex flex-col lg:flex-row">
        <div className="flex-1 p-12 md:p-24 flex flex-col justify-center">
          <span className="text-[10px] text-brand-gold uppercase tracking-[0.3em] font-bold mb-4 block">
            Visit Us
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-black mb-10">
            Location & Hours
          </h2>
          
          <div className="space-y-8">
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-brand-gold mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-sans uppercase tracking-[0.2em] text-[10px] font-bold text-brand-black mb-2">Address</h4>
                <p className="font-sans font-light text-brand-black/80 leading-relaxed text-sm">
                  6A Ogbunike St, Eti-Osa<br />
                  Lekki 105102, Lagos<br />
                  Nigeria
                </p>
                <a href="https://maps.google.com/?q=SOHO+LAGOS+LEKKI+6A+Ogbunike+St" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 border-b border-brand-gold text-brand-gold pb-0.5 font-sans uppercase tracking-[0.2em] hover:text-brand-black hover:border-brand-black transition-colors text-[9px] font-bold">
                  Get Directions
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <Clock className="w-5 h-5 text-brand-gold mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-sans uppercase tracking-[0.2em] text-[10px] font-bold text-brand-black mb-2">Opening Hours</h4>
                <p className="font-sans font-light text-brand-black/80 leading-relaxed text-sm">
                  Monday - Sunday<br />
                  Open - Closes 11:30 PM
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <Phone className="w-5 h-5 text-brand-gold mr-4 shrink-0 mt-1" />
              <div>
                <h4 className="font-sans uppercase tracking-[0.2em] text-[10px] font-bold text-brand-black mb-2">Contact</h4>
                <p className="font-sans font-light text-brand-black/80 mb-1 text-sm">0916 856 6725</p>
                <div className="flex gap-4 mt-4">
                  <a href="tel:09168566725" className="px-6 py-2.5 bg-brand-black text-brand-gold font-sans uppercase tracking-[0.2em] text-[9px] hover:bg-brand-gold hover:text-brand-black transition-colors font-bold">
                    Call
                  </a>
                  <a href="https://wa.me/2349168566725" target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 border border-black/20 text-brand-black font-sans uppercase tracking-[0.2em] text-[9px] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-colors font-bold">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 min-h-[400px] lg:min-h-auto">
          {/* Using a styled iframe for the map */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.739775367683!2d3.444988775087!3d6.427494493563914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf5ac2a40dbbd%3A0xc6fb6c4ff6828dbd!2s6!5e0!3m2!1sen!2sng!4v1714000000000!5m2!1sen!2sng" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="SOHO Lagos Map"
            className="w-full h-full min-h-[400px] lg:min-h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
