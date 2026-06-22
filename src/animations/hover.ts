import { Variants } from "framer-motion";

export const glowHover: Variants = {
  idle: {
    scale: 1,
    boxShadow: "0px 0px 0px rgba(124, 0, 255, 0)"
  },
  hover: {
    scale: 1.05,
    boxShadow: "0px 0px 20px rgba(168, 85, 255, 0.6)",
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  },
  tap: {
    scale: 0.95
  }
};
