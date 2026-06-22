'use client';

import { useEffect, useRef, useState } from 'react';
import { useCustomCursor } from '@/hooks/useCustomCursor';

export const CustomCursor = () => {
  const { isSupported } = useCustomCursor();
  const cursorRef = useRef<HTMLDivElement>(null);
  
  // Trail state
  const [trail] = useState<{x: number, y: number}[]>(Array(5).fill({x: -100, y: -100}));
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!isSupported) return;

    const history: {x: number, y: number}[] = Array(5).fill({x: -100, y: -100});

    const onMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;

      // Update inner dot instantly
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      // Update trail history
      history.unshift({x, y});
      history.pop();

      // Apply trail using refs for max performance (bypassing React state render loop)
      history.forEach((pos, index) => {
        const el = trailRefs.current[index];
        if (el) {
          el.animate({
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`
          }, { duration: 150 + index * 50, fill: "forwards", easing: "cubic-bezier(0.175, 0.885, 0.32, 1.275)" });
        }
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [isSupported]);

  if (!isSupported) return null;

  return (
    <>
      {/* Trail Dots */}
      {trail.map((_, i) => (
        <div 
          key={i}
          ref={el => { trailRefs.current[i] = el; }}
          className="fixed top-0 left-0 rounded-full bg-brand-primary pointer-events-none z-[9998] mix-blend-screen"
          style={{ 
            width: `${12 - i * 2}px`, 
            height: `${12 - i * 2}px`,
            opacity: 0.8 - i * 0.15,
            transform: 'translate3d(-100px, -100px, 0)', 
            marginLeft: `-${(12 - i * 2) / 2}px`, 
            marginTop: `-${(12 - i * 2) / 2}px`,
            boxShadow: '0 0 10px #7C00FF'
          }}
        />
      ))}
      
      {/* Core Dot */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[10000]"
        style={{ transform: 'translate3d(-100px, -100px, 0)', marginLeft: '-3px', marginTop: '-3px', boxShadow: '0 0 8px #7C00FF, 0 0 12px #FFFFFF' }}
      />
    </>
  );
};
