'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { faqContent } from '@/content/faq';
import { useSoundEffects } from '@/hooks/useSoundEffects';

export const FAQSection = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const sounds = useSoundEffects();

  const toggleQuestion = (id: string) => {
    sounds.playClick();
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="w-full max-w-[800px] mx-auto px-6 py-24 relative z-10">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-syncopate font-bold text-3xl md:text-4xl text-white mb-4"
        >
          {faqContent.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-text-secondary"
        >
          {faqContent.subtitle}
        </motion.p>
      </div>

      <div className="space-y-4">
        {faqContent.questions.map((faq, index) => {
          const isOpen = openId === faq.id;

          return (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`border rounded-lg overflow-hidden transition-colors duration-300 ${
                isOpen ? 'bg-[#0D0D12] border-brand-primary/40' : 'bg-[#0A0A0E] border-white/5 hover:border-white/10'
              }`}
            >
              <button
                onClick={() => toggleQuestion(faq.id)}
                onMouseEnter={() => sounds.playHover()}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-syncopate text-sm md:text-base transition-colors ${isOpen ? 'text-brand-secondary' : 'text-white'}`}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-secondary' : 'text-text-disabled'}`} 
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-text-secondary text-sm md:text-base leading-relaxed border-t border-white/5 mt-2">
                      <div className="pt-4">
                        {faq.answer}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
