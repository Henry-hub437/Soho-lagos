import { motion } from 'motion/react';
import interiorImg from '../assets/images/gallery_interior_1779985331834.png';
import seafoodImg from '../assets/images/dish_seafood_1779985359799.png';
import premiumImg from '../assets/images/dish_premium_1779985315273.png';
import cocktailImg from '../assets/images/cocktail_signature_1779985292996.png';

const images = [
  { url: interiorImg, span: 'col-span-2 row-span-2' },
  { url: seafoodImg, span: 'col-span-1 row-span-1' },
  { url: premiumImg, span: 'col-span-1 row-span-1' },
  { url: cocktailImg, span: 'col-span-2 row-span-1' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-brand-cream border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-[10px] text-brand-gold uppercase tracking-[0.3em] font-bold mb-4 block">
              The Aesthetic
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-black mb-6">
              Gallery
            </h2>
            <div className="h-px w-20 bg-black/10"></div>
          </div>
          <a href="#" className="border-b border-black pb-0.5 font-sans uppercase tracking-[0.2em] hover:text-brand-gold hover:border-brand-gold transition-colors text-[9px] font-bold">
            View All Photos
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-black/5 p-px auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative overflow-hidden group bg-brand-cream ${img.span}`}
            >
              <img 
                src={img.url} 
                alt="Gallery item"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-brand-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
