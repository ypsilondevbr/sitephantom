'use client';

import { motion } from 'framer-motion';
import { ProductData } from '@/data/products';

export const ProductShowcase = ({ product }: { product: ProductData }) => {
  // If Trick, we show the 6m42s video placeholder
  const isTrick = product.id === 'phantom-trick';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full mb-12 rounded-lg overflow-hidden border border-white/10 bg-black relative group aspect-video"
    >
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />
      
      {/* Center content (Placeholder Video/Image) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-brand-primary/20 flex items-center justify-center border border-brand-primary/50 mb-4 group-hover:scale-110 transition-transform cursor-pointer shadow-[0_0_30px_rgba(124,0,255,0.3)]">
          <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-brand-primary border-b-[8px] border-b-transparent ml-1" />
        </div>
        <span className="font-syncopate tracking-widest text-sm text-brand-secondary">
          {isTrick ? 'DEMONSTRAÇÃO DE CAMPO' : 'OVERLAY PREVIEW'}
        </span>
      </div>

      {/* Video Controls Mock */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent flex items-center gap-4">
        <div className="w-full h-1 bg-white/20 rounded overflow-hidden">
          <div className="w-1/3 h-full bg-brand-primary" />
        </div>
        <span className="text-xs font-mono text-white/50">
          {isTrick ? '02:14 / 06:42' : '00:00 / --:--'}
        </span>
      </div>
    </motion.div>
  );
};
