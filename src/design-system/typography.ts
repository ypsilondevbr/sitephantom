// ==============================
// Design System: Typography
// ==============================

export const typography = {
  fonts: {
    heading: 'var(--font-syncopate), sans-serif',
    body: 'var(--font-inter), sans-serif',
  },
  sizes: {
    desktop: {
      heroTitle: '88px',
      h2: '48px',
      h3: '32px',
      bodyLg: '20px',
      bodyMd: '16px',
      bodySm: '14px',
      caption: '12px',
    },
    mobile: {
      heroTitle: '42px',
      h2: '32px',
      h3: '24px',
      bodyLg: '18px',
      bodyMd: '16px',
      bodySm: '14px',
      caption: '12px',
    }
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 900, // Para Syncopate impacto
  },
  letterSpacing: {
    tighter: '-0.04em',
    tight: '-0.02em',
    normal: '0',
    wide: '0.02em',
    wider: '0.05em',
    widest: '0.1em', // Para logos e badges
  }
};
