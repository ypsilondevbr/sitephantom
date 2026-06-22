'use client';

import { useEffect, useRef } from 'react';
import { createParticle, updateAndDrawParticles, Particle } from './particleEngine';
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';
import { useMouseGlow } from '@/hooks/useMouseGlow';

export const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { tier, prefersReducedMotion } = usePerformanceMonitor();
  const mouse = useMouseGlow();
  
  // Ref for mouse position inside animation loop
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    mouseRef.current = { x: mouse.x, y: mouse.y };
  }, [mouse]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Define amount of particles based on tier (INCREASED FURTHER)
    let particleCount = 800;
    if (tier === 'medium') particleCount = 300;
    if (tier === 'low') particleCount = 100;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let particles: Particle[] = Array.from({ length: particleCount }, () => createParticle(width, height));
    let animationFrameId: number;

    const render = () => {
      updateAndDrawParticles(ctx, particles, width, height, mouseRef.current.x, mouseRef.current.y);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      particles = Array.from({ length: particleCount }, () => createParticle(width, height));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [tier, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas 
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

export default ParticleField;
