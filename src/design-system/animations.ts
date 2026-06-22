// ==============================
// Design System: Animations
// ==============================

export const animationTokens = {
  duration: {
    fast: 0.2,
    normal: 0.5,
    slow: 0.8,
    cinematic: 1.2,
    ambient: 8 // Usado em glows infinitos e parallax suave
  },
  ease: {
    spring: [0.175, 0.885, 0.32, 1.275] as const, // Bounce suave
    outQuint: [0.23, 1, 0.32, 1] as const, // Reveal
    inOutExpo: [1, 0, 0, 1] as const // Transições drásticas
  },
  delays: {
    stagger: 0.15,
    heroSequence: [0, 0.2, 0.4, 0.6] // Entradas de badge, logo, title, features
  }
};
