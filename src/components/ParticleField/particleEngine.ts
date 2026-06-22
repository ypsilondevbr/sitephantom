// Engine for rendering high-performance particles on Canvas API

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  glow: boolean;
  baseAlpha: number;
}

export const createParticle = (width: number, height: number): Particle => {
  const isGlow = Math.random() > 0.8;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5 - 0.2, // Tends to float upwards slightly
    size: Math.random() * 2 + 0.5,
    alpha: 0,
    baseAlpha: isGlow ? 0.8 : 0.3,
    life: 0,
    maxLife: Math.random() * 200 + 100,
    glow: isGlow
  };
};

export const updateAndDrawParticles = (
  ctx: CanvasRenderingContext2D, 
  particles: Particle[], 
  width: number, 
  height: number,
  mouseX: number,
  mouseY: number
) => {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    // Minimalist Mouse interaction (repel gently)
    const dx = mouseX - p.x;
    const dy = mouseY - p.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < 80) {
      p.vx -= (dx / dist) * 0.01;
      p.vy -= (dy / dist) * 0.01;
    }

    // Update position
    p.x += p.vx;
    p.y += p.vy;
    p.life++;

    // Fade in/out logic
    if (p.life < p.maxLife * 0.2) {
      p.alpha = (p.life / (p.maxLife * 0.2)) * p.baseAlpha;
    } else if (p.life > p.maxLife * 0.8) {
      p.alpha = ((p.maxLife - p.life) / (p.maxLife * 0.2)) * p.baseAlpha;
    }

    // Reset if dead or out of bounds
    if (p.life >= p.maxLife || p.y < -10 || p.x < -10 || p.x > width + 10) {
      particles[i] = createParticle(width, height);
      particles[i].y = height + 10; // spawn at bottom
    }

    // Draw
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    
    if (p.glow) {
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#A855FF';
      ctx.fillStyle = `rgba(168, 85, 255, ${p.alpha})`;
    } else {
      ctx.shadowBlur = 0;
      ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
    }
    
    ctx.fill();
  }
};
