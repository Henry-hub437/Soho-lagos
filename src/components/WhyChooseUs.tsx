import { motion } from 'motion/react';
import { Flame, GlassWater, Sparkles, ChefHat } from 'lucide-react';

const features = [
  {
    icon: <ChefHat className="w-8 h-8 font-light" />,
    title: 'Master Chefs',
    description: 'Our culinary team brings decades of Michelin-star experience to your plate.'
  },
  {
    icon: <GlassWater className="w-8 h-8 font-light" />,
    title: 'Great Cocktails',
    description: 'Renowned for our meticulously crafted signature cocktails.'
  },
  {
    icon: <Sparkles className="w-8 h-8 font-light" />,
    title: 'Premium Ambiance',
    description: 'A beautifully curated aesthetic blending high-end fashion with dining.'
  },
  {
    icon: <Flame className="w-8 h-8 font-light" />,
    title: 'Locally Sourced',
    description: 'Only the freshest, highest quality local and imported ingredients.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-brand-cream text-brand-black border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[10px] text-brand-gold uppercase tracking-[0.3em] font-bold mb-4 block">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-black mb-6">
            The <span className="text-brand-gold">SOHO</span> Standard
          </h2>
          <div className="h-px w-20 bg-black/10 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col text-left group border border-black/5 p-8 bg-[#FDFBF7] transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-black/5 hover:border-brand-gold/30"
            >
              <div className="text-brand-gold mb-6">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl mb-4 text-brand-black italic">{feature.title}</h3>
              <p className="font-sans font-light text-brand-black/70 text-xs leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
