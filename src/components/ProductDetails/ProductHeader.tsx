'use client';

import { motion } from 'framer-motion';
import { ProductData } from '@/data/products';

const DetailsStatusBadge = ({ status }: { status: ProductData['status'] }) => {
  switch (status) {
    case 'UNDETECTED':
      return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-status-success/30 bg-status-success/10">
          <span className="w-2 h-2 bg-status-success rounded-full animate-pulse shadow-[0_0_8px_#00FF94]" />
          <span className="text-xs font-syncopate font-bold text-status-success uppercase tracking-widest">Undetected</span>
        </div>
      );
    case 'UPDATING':
      return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-status-warning/30 bg-status-warning/10">
          <span className="w-2 h-2 bg-status-warning rounded-full animate-pulse shadow-[0_0_8px_#FFD166]" />
          <span className="text-xs font-syncopate font-bold text-status-warning uppercase tracking-widest">Updating</span>
        </div>
      );
    case 'COMING SOON':
      return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-white/20 bg-white/5">
          <span className="w-2 h-2 bg-text-disabled rounded-full" />
          <span className="text-xs font-syncopate font-bold text-text-disabled uppercase tracking-widest">Em Breve</span>
        </div>
      );
    case 'EM DESENVOLVIMENTO':
      return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-[#A855FF]/30 bg-[#A855FF]/10">
          <span className="w-2 h-2 bg-[#A855FF] rounded-full animate-pulse shadow-[0_0_8px_#A855FF]" />
          <span className="text-xs font-syncopate font-bold text-[#A855FF] uppercase tracking-widest whitespace-nowrap">Em Desenvolvimento</span>
        </div>
      );
    default:
      return null;
  }
};

export const ProductHeader = ({ product }: { product: ProductData }) => {
  return (
    <div className="w-full pb-8 border-b border-white/5 mb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <DetailsStatusBadge status={product.status} />
          {product.isFlagship && (
            <span className="text-xs font-bold text-white bg-brand-primary px-3 py-1.5 rounded tracking-widest uppercase">
              Recomendado
            </span>
          )}
        </div>
        
        <h1 className="font-syncopate font-black text-4xl md:text-5xl lg:text-6xl text-white mb-2 uppercase tracking-tighter drop-shadow-lg">
          {product.name}
        </h1>
        <h2 className="text-brand-secondary text-lg md:text-xl font-syncopate tracking-widest uppercase mb-6">
          {product.tagline}
        </h2>
        
        <p className="text-text-secondary text-base md:text-lg max-w-3xl leading-relaxed">
          {product.description}
        </p>
      </motion.div>
    </div>
  );
};
