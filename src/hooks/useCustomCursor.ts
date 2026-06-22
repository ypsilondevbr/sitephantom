import { useEffect, useState } from 'react';

export const useCustomCursor = () => {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Ativa cursor customizado apenas em dispositivos com ponteiro fino (mouses/trackpads reais)
    const pointerQuery = window.matchMedia('(pointer: fine)');
    
    if (pointerQuery.matches) {
      setIsSupported(true);
      document.documentElement.classList.add('custom-cursor-active');
    }

    const handlePointerChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsSupported(true);
        document.documentElement.classList.add('custom-cursor-active');
      } else {
        setIsSupported(false);
        document.documentElement.classList.remove('custom-cursor-active');
      }
    };

    pointerQuery.addEventListener('change', handlePointerChange);

    return () => {
      pointerQuery.removeEventListener('change', handlePointerChange);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  return { isSupported };
};
