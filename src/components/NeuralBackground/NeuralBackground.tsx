'use client';

import { useParallax } from '@/hooks/useParallax';
import dynamic from 'next/dynamic';

// Particle field is heavy, load it dynamically without SSR
const ParticleField = dynamic(() => import('@/components/ParticleField/ParticleField'), { ssr: false });

export const NeuralBackground = () => {
  const gridParallax = useParallax({ strength: 2, reverse: true });
  const glowParallax = useParallax({ strength: 5, reverse: false });

  return (
    <div className="fixed inset-0 w-full h-full bg-background-main overflow-hidden z-[-1] pointer-events-none">
      
      {/* Noise Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
      />

      {/* Grid Tecnológico com Parallax (Minimalista) */}
      <div 
        ref={gridParallax as React.RefObject<HTMLDivElement>}
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(to right, #4A5568 1px, transparent 1px),
            linear-gradient(to bottom, #4A5568 1px, transparent 1px)
          `,
          backgroundSize: '8rem 8rem',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 60%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 60%)'
        }}
      />

      {/* Glow Central Responsivo (Minimalista) */}
      <div 
        ref={glowParallax as React.RefObject<HTMLDivElement>}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] md:w-[30vw] md:h-[30vw] rounded-full blur-[150px] opacity-10 pointer-events-none mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, #7C00FF 0%, transparent 60%)',
          animation: 'pulseGlow 12s ease-in-out infinite'
        }}
      />

      {/* Camada de Partículas */}
      <ParticleField />
      
      {/* Scanlines CRT effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-10 opacity-[0.04]"
        style={{
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
          backgroundSize: '100% 4px, 6px 100%'
        }}
      />
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulseGlow {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.08); }
        }
      `}} />
    </div>
  );
};
