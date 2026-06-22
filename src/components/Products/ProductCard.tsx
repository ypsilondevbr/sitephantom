'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProductData } from '@/data/products';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import Link from 'next/link';

const StatusBadge = ({ status }: { status: ProductData['status'] }) => {
  switch (status) {
    case 'UNDETECTED':
      return (
        <div className="flex items-center gap-2 px-2.5 py-1 rounded border border-status-success/30 bg-status-success/10">
          <span className="w-1.5 h-1.5 bg-status-success rounded-full animate-pulse shadow-[0_0_5px_#00FF94]" />
          <span className="text-[10px] font-syncopate font-bold text-status-success uppercase tracking-widest">Undetected</span>
        </div>
      );
    case 'UPDATING':
      return (
        <div className="flex items-center gap-2 px-2.5 py-1 rounded border border-status-warning/30 bg-status-warning/10">
          <span className="w-1.5 h-1.5 bg-status-warning rounded-full animate-pulse shadow-[0_0_5px_#FFD166]" />
          <span className="text-[10px] font-syncopate font-bold text-status-warning uppercase tracking-widest">Updating</span>
        </div>
      );
    case 'COMING SOON':
      return (
        <div className="flex items-center gap-2 px-2.5 py-1 rounded border border-white/20 bg-white/5">
          <span className="w-1.5 h-1.5 bg-text-disabled rounded-full" />
          <span className="text-[10px] font-syncopate font-bold text-text-disabled uppercase tracking-widest">Em Breve</span>
        </div>
      );
    case 'EM DESENVOLVIMENTO':
      return (
        <div className="flex items-center gap-2 px-2.5 py-1 rounded border border-[#A855FF]/30 bg-[#A855FF]/10">
          <span className="w-1.5 h-1.5 bg-[#A855FF] rounded-full animate-pulse shadow-[0_0_5px_#A855FF]" />
          <span className="text-[10px] font-syncopate font-bold text-[#A855FF] uppercase tracking-widest whitespace-nowrap">Em Desenvolvimento</span>
        </div>
      );
    default:
      return null;
  }
};

export const ProductCard = ({ product, index }: { product: ProductData; index: number }) => {
  const sounds = useSoundEffects();
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);

  const selectedPlan = product.plans[selectedPlanIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative flex flex-col p-6 rounded-lg border transition-all duration-500 overflow-hidden h-full ${
        product.isFlagship 
          ? 'bg-[#0A0A0E] border-brand-primary/30 md:col-span-2 lg:col-span-3 hover:border-brand-primary hover:shadow-[0_0_30px_rgba(124,0,255,0.15)]' 
          : 'bg-[#050508] border-white/10 hover:border-brand-secondary/50 hover:bg-[#0A0A0E]'
      }`}
    >
      {/* Holographic Border Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-secondary to-transparent" />
      </div>

      <div className={`flex flex-col ${product.isFlagship ? 'lg:flex-row' : ''} justify-between items-stretch gap-6 relative z-10 h-full`}>
        
        {/* Left Side: Info */}
        <div className="flex-1 flex flex-col space-y-4">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <StatusBadge status={product.status} />
            {product.isFlagship && (
              <span className="text-[10px] font-bold text-white bg-brand-primary px-2 py-0.5 rounded tracking-widest uppercase">
                Recomendado
              </span>
            )}
          </div>
          
          <div>
            <h3 className={`font-syncopate font-bold text-white mb-1 ${product.isFlagship ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
              {product.name}
            </h3>
            <p className="text-brand-secondary text-sm tracking-widest uppercase font-semibold">
              {product.tagline}
            </p>
          </div>

          <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-[500px]">
            {product.description}
          </p>

          <div className="pt-2 flex-1">
            <h4 className="text-xs font-syncopate text-white/50 mb-2 uppercase tracking-widest">Recursos Inclusos</h4>
            <ul className="space-y-1">
              {product.features.map((feat, i) => (
                <li key={i} className="text-text-secondary text-sm flex items-start gap-2">
                  <span className="text-brand-secondary mt-1">▹</span> {feat}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side: Pricing & Action */}
        <div className={`flex flex-col shrink-0 w-full ${product.isFlagship ? 'lg:w-[320px] lg:mt-0' : 'mt-auto'} gap-4 p-4 rounded bg-black/40 border border-white/5`}>
          {product.status === 'COMING SOON' ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8">
              <span className="text-text-disabled font-syncopate text-sm uppercase tracking-widest">Indisponível</span>
            </div>
          ) : (
            <>
              {/* Plan Selector */}
              <div className="flex flex-wrap gap-1 p-1 bg-black/60 rounded justify-center">
                {product.plans.map((plan, idx) => (
                  <button
                    key={plan.id}
                    onClick={() => {
                      sounds.playHover();
                      setSelectedPlanIndex(idx);
                    }}
                    className={`flex-1 min-w-[75px] py-1.5 text-[10px] font-syncopate uppercase tracking-widest rounded transition-all ${
                      selectedPlanIndex === idx 
                        ? 'bg-brand-primary text-white shadow-lg' 
                        : 'text-text-disabled hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {plan.name}
                  </button>
                ))}
              </div>

              {/* Price Display */}
              <div className="text-center py-2">
                <motion.div
                  key={selectedPlan.id}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-syncopate font-black text-2xl text-white"
                >
                  {selectedPlan.price}
                </motion.div>
              </div>

              {/* Action Button */}
              <Link href={`/produtos/${product.slug}`} className="w-full mt-auto" onClick={() => sounds.playClick()}>
                <button 
                  onMouseEnter={() => sounds.playHover()}
                  className="w-full py-3 bg-white/5 hover:bg-brand-primary text-white text-sm font-bold uppercase tracking-widest rounded border border-white/10 hover:border-brand-primary transition-all duration-300"
                >
                  Detalhes
                </button>
              </Link>
            </>
          )}
        </div>

      </div>
    </motion.div>
  );
};
