'use client';

import { motion } from 'framer-motion';

export const EnergyLogo = () => {
  return (
    <motion.div 
      className="relative flex items-center justify-center w-48 h-48 md:w-64 md:h-64"
      animate={{
        y: [0, -12, 0]
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <motion.img 
        src="/phantom-logo.png" 
        alt="Phantom Bypass Logo"
        className="w-full h-full object-contain relative z-10"
        initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* Partículas flutuando ao redor do logo */}
      <motion.div 
        className="absolute w-2 h-2 bg-brand-secondary rounded-full blur-[2px]"
        animate={{
          x: [-30, 30, -30],
          y: [-30, -50, -30],
          opacity: [0, 1, 0]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div 
        className="absolute right-0 w-1.5 h-1.5 bg-white rounded-full blur-[1px]"
        animate={{
          x: [30, -30, 30],
          y: [30, 50, 30],
          opacity: [0, 0.8, 0]
        }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
      />
      <motion.div 
        className="absolute bottom-0 left-10 w-3 h-3 bg-brand-primary rounded-full blur-[4px]"
        animate={{
          x: [0, 40, 0],
          y: [0, 20, 0],
          opacity: [0, 0.5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
      />
    </motion.div>
  );
};
