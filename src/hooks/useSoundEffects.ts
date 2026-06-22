'use client';

import { useEffect, useRef } from 'react';

// A classe SoundEngine usa Web Audio API para gerar sons SINTETIZADOS MODERNOS
// Focada em clicks de vidro/metal e graves (sci-fi puro), longe de 8-bit arcade.
class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  init() {
    if (typeof window !== 'undefined' && !this.ctx) {
      this.ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.4; // Volume master
      this.masterGain.connect(this.ctx.destination);
      
      // Cria buffer de white noise para sons "tech" e cliques hiper-realistas
      const bufferSize = this.ctx.sampleRate * 2; // 2 segundos de noise
      this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
    }
  }

  // Hover: Um "Tick" muito seco de alta frequência, quase como vidro (estilo Valorant UI)
  playHover() {
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Frequência muito alta para não soar como um beep, mas sim um "click" microscópico
    osc.frequency.setValueAtTime(6000, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(8000, this.ctx.currentTime + 0.01);

    gain.gain.setValueAtTime(0.02, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.02);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.03);
  }

  // Click: "Deep Sub Impact" + "Tech Snap" combinados (som moderno cibernético)
  playClick() {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const t = this.ctx.currentTime;

    // 1. Corpo Grave (O "Thud" do clique)
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(150, t);
    subOsc.frequency.exponentialRampToValueAtTime(20, t + 0.15); // Drop de grave pesado
    subGain.gain.setValueAtTime(0.4, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    subOsc.connect(subGain);
    subGain.connect(this.masterGain);
    subOsc.start(t);
    subOsc.stop(t + 0.15);

    // 2. Transiente Metálico (O ruído de alta frequência do clique)
    const noiseSrc = this.ctx.createBufferSource();
    noiseSrc.buffer = this.noiseBuffer;
    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 5000;
    const noiseGain = this.ctx.createGain();
    
    noiseGain.gain.setValueAtTime(0.15, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.03); // Noise muito rápido

    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noiseSrc.start(t);
    noiseSrc.stop(t + 0.03);
  }

  // Boot: Sweep de Frequência reverso estilo "Power Up" de arma de sci-fi
  playBoot() {
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Sobe de 30Hz (inaudível) até 400Hz rapidamente
    osc.frequency.setValueAtTime(30, t);
    osc.frequency.exponentialRampToValueAtTime(400, t + 0.4);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.8);
  }
}

export const useSoundEffects = () => {
  const engineRef = useRef<SoundEngine | null>(null);

  useEffect(() => {
    engineRef.current = new SoundEngine();
    
    const initEngine = () => {
      engineRef.current?.init();
      window.removeEventListener('click', initEngine);
      window.removeEventListener('keydown', initEngine);
    };
    
    window.addEventListener('click', initEngine);
    window.addEventListener('keydown', initEngine);

    return () => {
      window.removeEventListener('click', initEngine);
      window.removeEventListener('keydown', initEngine);
    };
  }, []);

  return {
    playHover: () => engineRef.current?.playHover(),
    playClick: () => engineRef.current?.playClick(),
    playBoot: () => {
      engineRef.current?.init();
      engineRef.current?.playBoot();
    }
  };
};
