'use client';

import { motion } from 'framer-motion';

export const ProductsHero = () => {
  return (
    <section className="relative w-full pt-40 pb-20 px-6 flex flex-col items-center text-center z-10">
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded border border-brand-primary/20 bg-brand-primary/5">
          <span className="w-2 h-2 bg-status-success rounded-full animate-pulse shadow-[0_0_5px_#00FF94]" />
          <span className="text-xs font-syncopate font-bold tracking-widest text-brand-secondary uppercase">CATÁLOGO OPERACIONAL</span>
        </div>

        <h1 className="font-syncopate font-black text-4xl md:text-6xl text-white mb-6 tracking-tighter uppercase drop-shadow-lg">
          Escolha sua <br className="hidden md:block" /> Vantagem.
        </h1>

        <p className="text-text-secondary text-base md:text-lg max-w-[600px] mx-auto leading-relaxed">
          Ferramentas táticas desenvolvidas para quem não aceita desvantagem. 
          Navegue pelo nosso arsenal e escolha o nível de poder que você precisa hoje.
        </p>
      </motion.div>
    </section>
  );
};
