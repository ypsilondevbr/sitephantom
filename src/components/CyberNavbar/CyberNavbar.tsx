'use client';

import { motion } from 'framer-motion';
import { landingContent } from '@/content/landing';
import { revealAnimation, glowHover } from '@/animations';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import Link from 'next/link';

export const CyberNavbar = () => {
  const sounds = useSoundEffects();

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full flex items-center justify-between px-8 py-6 z-50 mix-blend-difference"
      aria-label="Navegação principal"
    >
      {/* Esquerda: Logo */}
      <motion.div 
        className="flex items-center space-x-2 cursor-pointer group"
        variants={revealAnimation}
        initial="hidden"
        animate="visible"
        onMouseEnter={() => sounds.playHover()}
      >
        <span className="text-brand-secondary text-xl group-hover:drop-shadow-[0_0_8px_#A855FF] transition-all">👻</span>
        <span className="font-syncopate font-bold text-white tracking-widest text-lg group-hover:text-brand-secondary transition-colors">
          Phantom Bypass
        </span>
      </motion.div>

      {/* Centro: Links (Desktop apenas) perfeitamente centralizados */}
      <div className="hidden md:flex items-center space-x-12 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {landingContent.navbar.links.map((link) => (
          <Link 
            key={link.label}
            href={link.href}
            onMouseEnter={() => sounds.playHover()}
            onClick={() => sounds.playClick()}
            className="text-text-secondary hover:text-white text-[13px] uppercase tracking-widest font-semibold transition-colors relative group"
          >
            {link.label}
            <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-brand-primary transition-all duration-300 group-hover:w-full group-hover:-translate-x-1/2 -translate-x-1/2" />
          </Link>
        ))}
      </div>

      {/* Direita: Botões */}
      <div className="flex items-center space-x-4">
        <motion.button 
          variants={glowHover}
          initial="idle"
          whileHover="hover"
          whileTap="tap"
          onMouseEnter={() => sounds.playHover()}
          onClick={() => sounds.playClick()}
          className="text-text-secondary hover:text-white text-sm font-medium transition-colors px-4 py-2 rounded relative"
          aria-label="Fazer login"
        >
          {landingContent.navbar.buttons.login}
          <div className="absolute inset-0 border border-brand-primary/0 hover:border-brand-primary/30 rounded transition-colors" />
        </motion.button>
        <motion.button 
          variants={glowHover}
          initial="idle"
          whileHover="hover"
          whileTap="tap"
          onMouseEnter={() => sounds.playHover()}
          onClick={() => sounds.playClick()}
          className="bg-brand-primary text-white text-sm font-semibold px-6 py-2 rounded-[4px] relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary"
          aria-label="Registrar nova conta"
        >
          <span className="relative z-10">{landingContent.navbar.buttons.register}</span>
          <div className="absolute inset-0 bg-brand-secondary opacity-0 hover:opacity-20 transition-opacity" />
        </motion.button>
      </div>
    </motion.nav>
  );
};
