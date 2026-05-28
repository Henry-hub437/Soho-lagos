import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-cream text-brand-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full relative"
          >
            <div className="relative h-[600px] w-full">
              <img 
                src="/src/assets/images/gallery_lounge_1779986500000.png" 
                alt="SOHO Interior" 
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/src/assets/images/gallery_interior_1779985331834.png';
                }}
                className="absolute inset-0 w-full h-full object-cover rounded-sm"
              />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 border-2 border-brand-gold hidden md:block -z-10"></div>
              <div className="absolute -top-8 -left-8 w-64 h-64 border-2 border-brand-black/10 hidden md:block -z-10"></div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <span className="text-[10px] text-brand-gold uppercase tracking-[0.2em] mb-4 font-bold block">
              The SOHO Story
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-brand-black leading-tight">
              Redefining Luxury Dining in Lekki
            </h2>
            <div className="h-px w-20 bg-black/10 mb-8"></div>
            
            <p className="text-brand-black/80 font-serif italic text-lg leading-relaxed mb-6">
              Located in the heart of Lekki, Lagos at 6A Ogbunike Street, SOHO represents the pinnacle of modern gastronomy. 
              We blend international culinary techniques with the vibrant, bold flavors of Nigeria.
            </p>
            <p className="text-brand-black/70 font-sans text-xs leading-relaxed mb-8">
              Our space is designed for the discerning palate—those who appreciate fine dining, masterfully crafted cocktails, 
              and an atmosphere of unparalleled elegance. Whether it's a romantic dinner, a business meetup, or a grand celebration, 
              SOHO LAGOS LEKKI is your sanctuary of taste.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-10 border-l border-black/10 pl-6">
              <div>
                <h4 className="text-3xl font-serif text-brand-gold mb-1 italic">10+</h4>
                <p className="font-sans text-[10px] uppercase tracking-widest text-brand-black/60 font-medium">Signature Cocktails</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-brand-gold mb-1 italic">5★</h4>
                <p className="font-sans text-[10px] uppercase tracking-widest text-brand-black/60 font-medium">Dining Experience</p>
              </div>
            </div>

            <a 
              href="#about" 
              className="inline-flex items-center gap-2 border-b border-brand-black pb-1 font-sans text-[10px] font-bold tracking-widest uppercase hover:text-brand-gold hover:border-brand-gold transition-colors"
            >
              Read More
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
