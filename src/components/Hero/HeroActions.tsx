'use client';

import { motion } from 'framer-motion';
import { landingContent } from '@/content/landing';
import { glowHover } from '@/animations';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import Link from 'next/link';

export const HeroActions = () => {
  const sounds = useSoundEffects();

  return (
    <motion.div 
      className="flex flex-col items-center space-y-8 mb-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.4 }}
    >
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
        {/* Primary Button */}
        <motion.button
          variants={glowHover}
          initial="idle"
          whileHover="hover"
          whileTap="tap"
          onMouseEnter={() => sounds.playHover()}
          onClick={() => sounds.playClick()}
          className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-white font-bold tracking-wide rounded border border-brand-secondary/50 relative overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span className="absolute top-0 left-[-100%] w-full h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-50 group-hover:animate-sweep" />
          <span className="relative z-10 inline-block group-hover:animate-text-glitch">{landingContent.hero.buttons.primary}</span>
          <div className="absolute inset-0 bg-brand-secondary opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
        </motion.button>

        {/* Secondary Button */}
        <Link href="/produtos" className="w-full sm:w-auto">
          <motion.button 
            variants={glowHover}
            initial="idle"
            whileHover="hover"
            whileTap="tap"
            onMouseEnter={() => sounds.playHover()}
            onClick={() => sounds.playClick()}
            className="w-full px-8 py-4 bg-transparent text-white font-medium rounded border border-brand-primary relative overflow-hidden group transition-colors duration-300"
          >
            <span className="relative z-10">{landingContent.hero.buttons.secondary}</span>
            <div className="absolute inset-0 bg-brand-primary opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </motion.button>
        </Link>
      </div>

      {/* Footer Info */}
      <div className="flex items-center space-x-6 text-sm">
        <span className="text-status-success font-medium flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
          {landingContent.hero.footerInfo.left}
        </span>
        <span className="text-text-disabled">|</span>
        <a 
          href="#" 
          className="text-text-secondary hover:text-white transition-colors flex items-center gap-2 group"
          onMouseEnter={() => sounds.playHover()}
        >
          {/* Discord Icon SVG */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" height="16" fill="currentColor" 
            className="group-hover:text-[#5865F2] transition-colors"
            viewBox="0 0 127.14 96.36">
            <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a67.55,67.55,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.14h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.31,60,73.31,53s5-12.74,11.43-12.74S96.1,46,96,53,91,65.69,84.69,65.69Z"/>
          </svg>
          {landingContent.hero.footerInfo.right}
        </a>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sweep {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        .animate-sweep {
          animation: sweep 2s linear infinite;
        }

        @keyframes text-glitch-hover {
          0% { transform: translate(0) skew(0deg); text-shadow: none; }
          20% { transform: translate(-2px, 1px) skew(-10deg); text-shadow: -2px 0 #00FF94, 2px 0 #FF3366; }
          40% { transform: translate(2px, -1px) skew(10deg); text-shadow: 2px 0 #00FF94, -2px 0 #FF3366; }
          60% { transform: translate(-1px, 2px) skew(-5deg); text-shadow: -2px 0 #00FF94, 2px 0 #FF3366; }
          80% { transform: translate(1px, -2px) skew(5deg); text-shadow: 2px 0 #00FF94, -2px 0 #FF3366; }
          100% { transform: translate(0) skew(0deg); text-shadow: none; }
        }
        .animate-text-glitch {
          animation: text-glitch-hover 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
        }
      `}} />
    </motion.div>
  );
};
