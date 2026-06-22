import { animationTokens } from "@/design-system";
import { Variants } from "framer-motion";

export const revealAnimation: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(10px)', scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)', 
    scale: 1,
    transition: {
      duration: animationTokens.duration.normal,
      ease: animationTokens.ease.outQuint
    }
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: animationTokens.delays.stagger
    }
  }
};
