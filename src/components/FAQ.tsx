import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need to make a reservation?',
    answer: 'While walk-ins are welcome subject to availability, we strongly recommend making a reservation, especially for dinner and weekends, to guarantee your table.'
  },
  {
    question: 'What is the dress code?',
    answer: 'Our dress code is smart elegant. We request that guests avoid athleisure, beachwear, and flip-flops. Gentlemen are encouraged to wear collared shirts.'
  },
  {
    question: 'Do you have private dining spaces?',
    answer: 'Yes, SOHO features an exclusive private dining room perfect for business meetings, birthdays, or intimate celebrations. Please contact us directly to book.'
  },
  {
    question: 'Is parking available?',
    answer: 'We provide secure valet parking for all our guests at the restaurant premises in Lekki.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#FDFBF7] border-t border-black/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[10px] text-brand-gold uppercase tracking-[0.3em] font-bold mb-4 block">
            Information
          </span>
          <h2 className="text-4xl font-serif text-brand-black mb-6">
            Frequently Asked Questions
          </h2>
          <div className="h-px w-20 bg-black/10 mx-auto"></div>
        </div>

        <div className="space-y-px bg-black/5 p-px">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-brand-cream"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-6 flex justify-between items-center bg-transparent focus:outline-none"
              >
                <span className="font-serif text-lg text-brand-black text-left">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-brand-gold flex-shrink-0 ml-4" />
                ) : (
                  <Plus className="w-5 h-5 text-brand-gold flex-shrink-0 ml-4" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 border-t border-black/5 mx-6 mt-2">
                      <p className="text-brand-black/70 font-sans font-light pt-4 leading-relaxed text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
