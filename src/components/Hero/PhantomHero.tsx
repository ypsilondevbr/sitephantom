'use client';


import { HeroTitle } from './HeroTitle';
import { HeroActions } from './HeroActions';
import { HeroFeatures } from './HeroFeatures';
import { EnergyLogo } from '../EnergyLogo/EnergyLogo';
import { CyberHUD } from '../HUD/CyberHUD';

export const PhantomHero = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center pt-20 pb-10 px-4 md:px-8 overflow-hidden z-10">
      <CyberHUD />
      
      <div className="mb-12">
        <EnergyLogo />
      </div>

      <HeroTitle />
      <HeroActions />
      
      <div className="mt-auto pt-10">
        <HeroFeatures />
      </div>
    </section>
  );
};
