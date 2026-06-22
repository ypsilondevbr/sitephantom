import { useState, useEffect } from 'react';

export type PerformanceTier = 'low' | 'medium' | 'high';

export const usePerformanceMonitor = () => {
  const [tier, setTier] = useState<PerformanceTier>('high');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Verificar reduced motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    motionQuery.addEventListener('change', handleMotionChange);

    // Heurística simples de performance baseada em threads lógicas (cores)
    const hardwareConcurrency = navigator.hardwareConcurrency || 4;
    
    // Teste de memória RAM se disponível (Chrome/Edge)
    const deviceMemory = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 4;

    if (hardwareConcurrency <= 4 || deviceMemory <= 4) {
      setTier('low');
    } else if (hardwareConcurrency <= 8) {
      setTier('medium');
    } else {
      setTier('high');
    }

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return { tier, prefersReducedMotion };
};
