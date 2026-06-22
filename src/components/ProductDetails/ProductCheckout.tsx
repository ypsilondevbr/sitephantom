'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProductData } from '@/data/products';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { landingContent } from '@/content/landing';

export const ProductCheckout = ({ product }: { product: ProductData }) => {
  const sounds = useSoundEffects();
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);

  const handleCheckout = () => {
    sounds.playClick();
    window.open('https://discord.gg/SEU_DISCORD_AQUI', '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={`sticky top-32 flex flex-col p-6 rounded-lg border bg-[#050508] transition-all duration-500 overflow-hidden ${
        product.isFlagship 
          ? 'border-brand-primary/50 shadow-[0_0_40px_rgba(124,0,255,0.15)]' 
          : 'border-white/10 hover:border-brand-secondary/50'
      }`}
    >
      {/* Holographic Edge */}
      {product.isFlagship && (
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-primary to-transparent" />
      )}

      <h3 className="font-syncopate font-bold text-white text-xl mb-6 uppercase tracking-widest">
        Selecione o Plano
      </h3>

      {product.status === 'COMING SOON' ? (
        <div className="flex-1 flex flex-col items-center justify-center py-12 bg-black/40 rounded border border-white/5">
          <span className="text-text-disabled font-syncopate text-sm uppercase tracking-widest text-center">
            Sistema Indisponível<br/>no momento
          </span>
        </div>
      ) : (
        <>
          {/* Plan Selector */}
          <div className="flex flex-col gap-3 mb-8">
            {product.plans.map((plan, idx) => (
              <button
                key={plan.id}
                onClick={() => {
                  sounds.playHover();
                  setSelectedPlanIndex(idx);
                }}
                className={`flex justify-between items-center p-4 border rounded transition-all duration-300 ${
                  selectedPlanIndex === idx 
                    ? 'border-brand-primary bg-brand-primary/10' 
                    : 'border-white/5 bg-black/40 hover:border-white/20'
                }`}
              >
                <span className={`font-syncopate uppercase tracking-widest text-sm ${selectedPlanIndex === idx ? 'text-brand-primary font-bold' : 'text-white/70'}`}>
                  {plan.name}
                </span>
                <span className={`font-syncopate font-black ${selectedPlanIndex === idx ? 'text-white' : 'text-white/50'}`}>
                  {plan.price}
                </span>
              </button>
            ))}
          </div>

          {/* Action Button */}
          <button 
            onClick={handleCheckout}
            onMouseEnter={() => sounds.playHover()}
            className="relative group w-full py-4 bg-white/5 hover:bg-brand-primary text-white text-lg font-syncopate font-bold uppercase tracking-widest rounded border border-white/10 hover:border-brand-primary transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              Comprar Agora
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500" />
          </button>
          
          <p className="text-center text-text-disabled text-xs mt-4 font-mono">
            Transação segura. Redirecionamento para a central.
          </p>
        </>
      )}
    </motion.div>
  );
};
