'use client';

export const ProductsBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-background-main">
      {/* Grade de Radar Dinâmica */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-screen"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(124, 0, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(124, 0, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 0%, transparent 80%)'
        }}
      />

      {/* Scanline horizontal sutil (Radar varrendo) */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-primary opacity-30 shadow-[0_0_15px_2px_#7C00FF] animate-[scanline_8s_linear_infinite]" />

      {/* Ruído Cibernético */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Glowes laterais focados no tema militar/hacker */}
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-brand-accent/10 rounded-full blur-[150px]" />
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-brand-primary/10 rounded-full blur-[150px]" />

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scanline {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
      `}} />
    </div>
  );
};
