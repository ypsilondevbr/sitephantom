import { useEffect, useRef } from 'react';

interface UseParallaxOptions {
  strength?: number;
  reverse?: boolean;
}

export const useParallax = ({ strength = 10, reverse = false }: UseParallaxOptions = {}) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      
      // Calculate center of screen
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      
      const dir = reverse ? -1 : 1;
      
      // Request animation frame for performance
      requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate3d(${x * strength * dir}px, ${y * strength * dir}px, 0)`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [strength, reverse]);

  return ref;
};
