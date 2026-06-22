'use client';

import { motion } from 'framer-motion';
import { advantagesContent } from '@/content/advantages';

export const AdvantagesPanel = () => {
  return (
    <section id="recursos" className="w-full max-w-[1200px] mx-auto px-6 py-24 relative z-10">
      
      {/* Header section */}
      <div className="mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-syncopate font-bold text-4xl md:text-5xl text-white mb-4"
        >
          {advantagesContent.title}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-text-secondary text-lg max-w-2xl"
        >
          {advantagesContent.subtitle}
        </motion.p>
      </div>

      {/* Grid de Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {advantagesContent.features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#0A0A0E] border border-white/5 rounded-xl p-6 md:p-8 hover:bg-[#0D0D12] hover:border-brand-primary/30 transition-all duration-300 group flex flex-col sm:flex-row gap-6 relative overflow-hidden"
            >
              {/* Ícone */}
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[#14002A] border border-brand-primary/20 flex items-center justify-center text-brand-secondary group-hover:scale-110 group-hover:text-brand-primary transition-all duration-300">
                <Icon className="w-5 h-5" />
              </div>

              {/* Textos */}
              <div className="flex-col">
                <h3 className="font-syncopate font-semibold text-white text-lg mb-2 flex items-center gap-3">
                  {feature.title}
                  {feature.tag && (
                    <span className="text-[10px] tracking-widest text-brand-secondary bg-brand-primary/10 border border-brand-primary/20 px-2 py-0.5 rounded uppercase">
                      {feature.tag}
                    </span>
                  )}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Subtle hover glow no background do card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-primary/0 rounded-full blur-[50px] group-hover:bg-brand-primary/10 transition-colors duration-500 pointer-events-none" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
