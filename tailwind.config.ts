import type { Config } from "tailwindcss";
import { colors, typography, spacing, animationTokens } from "./src/design-system";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/design-system/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: colors.brand,
        background: colors.background,
        text: colors.text,
        status: colors.status,
      },
      fontFamily: {
        syncopate: ['var(--font-syncopate)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      spacing: {
        ...spacing,
      },
      transitionDuration: {
        fast: `${animationTokens.duration.fast * 1000}ms`,
        normal: `${animationTokens.duration.normal * 1000}ms`,
        slow: `${animationTokens.duration.slow * 1000}ms`,
      },
      backgroundImage: {
        'glow-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
};
export default config;
