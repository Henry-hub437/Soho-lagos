import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const reviews: Testimonial[] = [
  {
    id: '1',
    name: 'Chidi O.',
    review: 'Absolutely stunning ambiance. The tomahawk steak was cooked to perfection and their signature cocktails are unmatched in Lagos.',
    rating: 5
  },
  {
    id: '2',
    name: 'Aisha F.',
    review: 'SOHO is redefining high-end dining in Lekki. The service was impeccable from the moment we stepped in.',
    rating: 5
  },
  {
    id: '3',
    name: 'Michael T.',
    review: 'Great spot for a business dinner. The sophisticated decor and curated menu made for a highly impressive evening.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#FDFBF7] relative border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[10px] text-brand-gold uppercase tracking-[0.3em] font-bold mb-4 block">
            Guest Experiences
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-black mb-6">
            Hear From Our Guests
          </h2>
          <div className="h-px w-20 bg-black/10 mx-auto mb-4"></div>
          <p className="text-brand-black/60 font-serif italic text-sm">Rated 4.2 stars by over 87 guests</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/5 p-px">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-brand-cream p-10 relative group overflow-hidden flex flex-col justify-between"
            >
              <div>
                <Quote className="text-black/5 w-10 h-10 mb-6" />
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <p className="text-brand-black/90 font-serif leading-relaxed mb-8 italic">
                  "{review.review}"
                </p>
              </div>
              <h4 className="font-sans uppercase tracking-[0.2em] text-[9px] font-bold text-brand-black">
                {review.name}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
