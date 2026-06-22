'use client';

import { motion } from 'framer-motion';
import { landingContent } from '@/content/landing';
import { useEffect, useState } from 'react';

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+{}[]|;:<>?/';

const DatamoshText = ({ text, delayMs }: { text: string; delayMs: number }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    // Start scrambling after delay
    const startTimeout = setTimeout(() => {
      setIsGlitching(true);
      let iterations = 0;
      
      const interval = setInterval(() => {
        setDisplayText((prev) => 
          prev.split('').map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iterations) return text[index];
            return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
          }).join('')
        );

        if (iterations >= text.length) {
          clearInterval(interval);
          setIsGlitching(false);
          setDisplayText(text);
        }

        iterations += 1 / 3; // Slows down the decoding effect
      }, 30);

      return () => clearInterval(interval);
    }, delayMs);

    return () => clearTimeout(startTimeout);
  }, [text, delayMs]);

  return (
    <div className={`relative inline-block ${isGlitching ? 'glitch-datamosh' : ''}`} data-text={displayText}>
      {displayText}
    </div>
  );
};

export const HeroTitle = () => {
  const titleWords = landingContent.hero.title.split(' ');

  return (
    <div className="flex flex-col items-center text-center space-y-6 mb-12">
      {/* Title with word stagger and Datamosh Glitch */}
      <h1 className="font-syncopate font-black text-[38px] md:text-[79px] leading-tight tracking-tight text-white drop-shadow-lg flex flex-wrap justify-center gap-4 relative">
        {titleWords.map((word, index) => (
          <motion.span
            key={index}
            className="relative inline-block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.5,
              delay: 1.2 + index * 0.4,
              ease: "easeOut"
            }}
          >
            <DatamoshText text={word} delayMs={400 + index * 200} />
          </motion.span>
        ))}
      </h1>

      {/* Subtitle */}
      <motion.h2 
        className="font-syncopate text-[22px] md:text-[29px] text-text-secondary font-medium tracking-wide mt-2"
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.5, delay: 3.5, ease: "easeOut" }}
      >
        {landingContent.hero.subtitle}
      </motion.h2>

      {/* Description */}
      <motion.p 
        className="max-w-[600px] text-text-secondary text-base md:text-lg leading-relaxed mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 4.2 }}
      >
        {landingContent.hero.description}
      </motion.p>

      <style dangerouslySetInnerHTML={{__html: `
        /* Datamosh Glitch Effect CSS */
        .glitch-datamosh {
          position: relative;
          color: white;
          animation: glitch-skew 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite;
        }

        .glitch-datamosh::before,
        .glitch-datamosh::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #000000;
        }

        .glitch-datamosh::before {
          left: 2px;
          text-shadow: -2px 0 #7C00FF;
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
          animation: glitch-anim-1 0.2s linear infinite alternate-reverse;
        }

        .glitch-datamosh::after {
          left: -2px;
          text-shadow: -2px 0 #00FF94;
          clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
          animation: glitch-anim-2 0.3s linear infinite alternate-reverse;
        }

        @keyframes glitch-anim-1 {
          0% { clip-path: polygon(0 2%, 100% 2%, 100% 5%, 0 5%); transform: translate(-2px, 1px); }
          20% { clip-path: polygon(0 15%, 100% 15%, 100% 15%, 0 15%); transform: translate(2px, -1px); }
          40% { clip-path: polygon(0 10%, 100% 10%, 100% 20%, 0 20%); transform: translate(1px, 2px); }
          60% { clip-path: polygon(0 1%, 100% 1%, 100% 2%, 0 2%); transform: translate(-1px, -2px); }
          80% { clip-path: polygon(0 33%, 100% 33%, 100% 33%, 0 33%); transform: translate(2px, 1px); }
          100% { clip-path: polygon(0 44%, 100% 44%, 100% 44%, 0 44%); transform: translate(-2px, -1px); }
        }

        @keyframes glitch-anim-2 {
          0% { clip-path: polygon(0 25%, 100% 25%, 100% 30%, 0 30%); transform: translate(2px, -1px); }
          20% { clip-path: polygon(0 3%, 100% 3%, 100% 3%, 0 3%); transform: translate(-2px, 1px); }
          40% { clip-path: polygon(0 5%, 100% 5%, 100% 20%, 0 20%); transform: translate(2px, 2px); }
          60% { clip-path: polygon(0 2%, 100% 2%, 100% 2%, 0 2%); transform: translate(-1px, -2px); }
          80% { clip-path: polygon(0 28%, 100% 28%, 100% 28%, 0 28%); transform: translate(2px, 1px); }
          100% { clip-path: polygon(0 40%, 100% 40%, 100% 40%, 0 40%); transform: translate(-2px, -1px); }
        }

        @keyframes glitch-skew {
          0% { transform: skew(0deg); }
          20% { transform: skew(-5deg); }
          40% { transform: skew(4deg); }
          60% { transform: skew(-2deg); }
          80% { transform: skew(3deg); }
          100% { transform: skew(0deg); }
        }
      `}} />
    </div>
  );
};
