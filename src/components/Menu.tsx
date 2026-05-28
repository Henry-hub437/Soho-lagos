import { motion } from 'motion/react';
import { MenuItem } from '../types';
import dishPremium from '../assets/images/dish_premium_1779985315273.png';
import cocktailSignature from '../assets/images/cocktail_signature_1779985292996.png';

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'SOHO Signature Tomahawk',
    description: 'Dry-aged premium cut, truffle butter, roasted root vegetables.',
    price: '₦45,000',
    image: dishPremium,
    category: 'Mains'
  },
  {
    id: '2',
    name: 'Lekki Seafood Platter',
    description: 'Grilled lobster, jumbo prawns, calamari, spicy lemon garlic butter.',
    price: '₦40,000',
    image: dishPremium,
    category: 'Mains'
  },
  {
    id: '3',
    name: 'Golden Margarita',
    description: 'Premium tequila, fresh lime, agave, 24k gold flakes.',
    price: '₦12,000',
    image: cocktailSignature,
    category: 'Drinks'
  },
  {
    id: '4',
    name: 'Smoked Old Fashioned',
    description: 'Aged bourbon, bitters, orange zest, cherry wood smoke.',
    price: '₦15,000',
    image: cocktailSignature,
    category: 'Drinks'
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-brand-cream text-brand-black relative border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[10px] text-brand-gold uppercase tracking-[0.3em] font-bold mb-4 block">
            Discover Our Offerings
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-black mb-6">
            Featured Menu
          </h2>
          <div className="h-px w-20 bg-black/10 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {menuItems.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 group cursor-pointer"
            >
              <div className="w-full sm:w-48 h-48 overflow-hidden flex-shrink-0 relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center border-b border-black/5 pb-4 sm:border-none sm:pb-0">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-serif text-brand-black group-hover:text-brand-gold transition-colors italic">{item.name}</h3>
                  <div className="flex-1 border-b border-black/10 mx-4 basis-[5%]"></div>
                  <span className="font-sans font-bold text-sm shrink-0">{item.price}</span>
                </div>
                <p className="text-brand-black/60 font-sans text-xs font-light leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-4">
                  <span className="text-[9px] tracking-widest text-brand-black border border-black/10 px-2 py-1 uppercase font-bold">
                    {item.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-brand-black/60 text-sm italic font-serif mb-6">
            Average cost: ₦30,000–40,000 per person
          </p>
          <a href="#" className="inline-block border border-black px-8 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all">
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
