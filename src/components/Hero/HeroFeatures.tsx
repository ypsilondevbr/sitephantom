'use client';

import { motion } from 'framer-motion';
import { landingContent } from '@/content/landing';
import { staggerContainer } from '@/animations';

export const HeroFeatures = () => {
  return (
    <motion.div 
      className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 mt-8"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {landingContent.features.map((feature) => (
        <motion.div 
          key={feature.id}
          className="flex items-center gap-3"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
          }}
        >
          {/* Hexagon/Diamond bullet */}
          <div className="w-2 h-2 rotate-45 bg-brand-primary shadow-[0_0_8px_#A855FF]" />
          <span className="text-sm font-semibold tracking-widest text-text-secondary uppercase">
            {feature.text}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
};
