'use client';

import { useEffect, useRef, useState } from 'react';

// --- EFEITO 1: Terminal Hacker (Memory Dump) ---
const MemoryDump = ({ position }: { position: 'left' | 'right' }) => {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    // Gera blocos de memória fictícios (ex: 0x8F94A2B1)
    const generateHex = () => {
      const chars = '0123456789ABCDEF';
      let hex = '0x';
      for (let i = 0; i < 8; i++) hex += chars[Math.floor(Math.random() * chars.length)];
      return hex;
    };

    // Preenche com 30 linhas iniciais
    setLines(Array.from({ length: 30 }, generateHex));

    const interval = setInterval(() => {
      setLines(prev => {
        const newLines = [...prev];
        newLines.shift(); // Remove o primeiro
        newLines.push(generateHex()); // Adiciona no fim
        return newLines;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className={`fixed top-0 ${position === 'left' ? 'left-4' : 'right-4'} h-screen w-32 overflow-hidden pointer-events-none opacity-[0.04] z-0 flex flex-col justify-center`}
    >
      <div className="font-syncopate text-[10px] tracking-widest text-brand-secondary flex flex-col gap-2">
        {lines.map((line, i) => (
          <div key={i} className="whitespace-nowrap">{line}</div>
        ))}
      </div>
      
      {/* Máscaras de gradiente para suavizar as pontas */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-background-main to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-background-main to-transparent" />
    </div>
  );
};

// --- EFEITO 2: Rede Neural Interativa (Canvas) ---
const NeuralNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const nodes: { x: number, y: number, vx: number, vy: number }[] = [];
    // Espaçamento do grid de nós
    const spacing = 100;
    const rows = Math.ceil(height / spacing) + 1;
    const cols = Math.ceil(width / spacing) + 1;

    // Cria nós levemente randomizados ao redor de um grid perfeito
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        nodes.push({
          x: j * spacing + (Math.random() * 40 - 20),
          y: i * spacing + (Math.random() * 40 - 20),
          vx: (Math.random() - 0.5) * 0.2, // movimento autônomo quase imperceptível
          vy: (Math.random() - 0.5) * 0.2
        });
      }
    }

    let mouseX = -1000;
    let mouseY = -1000;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Atualiza nós
      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;
        // Bounding box bounce suave
        if (node.x < -50 || node.x > width + 50) node.vx *= -1;
        if (node.y < -50 || node.y > height + 50) node.vy *= -1;
      });

      const maxDistance = 250; // Raio de conexão do mouse

      nodes.forEach((node, i) => {
        // Distância do mouse
        const dx = mouseX - node.x;
        const dy = mouseY - node.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);

        if (distToMouse < maxDistance) {
          // Opacidade baseada na distância (esmaece nas bordas do raio)
          const alpha = 1 - (distToMouse / maxDistance);
          
          // Desenha o nó (ponto) iluminado pelo mouse
          ctx.beginPath();
          ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(168, 85, 255, ${alpha * 0.5})`;
          ctx.fill();

          // Conecta o mouse ao nó
          ctx.beginPath();
          ctx.moveTo(mouseX, mouseY);
          ctx.lineTo(node.x, node.y);
          ctx.strokeStyle = `rgba(124, 0, 255, ${alpha * 0.15})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Conecta os nós próximos entre si caso estejam no raio do mouse
          for (let j = i + 1; j < nodes.length; j++) {
            const otherNode = nodes[j];
            const dxNode = otherNode.x - node.x;
            const dyNode = otherNode.y - node.y;
            const distNode = Math.sqrt(dxNode * dxNode + dyNode * dyNode);

            // Se o outro nó for próximo o suficiente e também estiver no range do mouse
            if (distNode < 120) {
              const dxOtherMouse = mouseX - otherNode.x;
              const dyOtherMouse = mouseY - otherNode.y;
              const distOtherMouse = Math.sqrt(dxOtherMouse * dxOtherMouse + dyOtherMouse * dyOtherMouse);
              
              if (distOtherMouse < maxDistance) {
                ctx.beginPath();
                ctx.moveTo(node.x, node.y);
                ctx.lineTo(otherNode.x, otherNode.y);
                const lineAlpha = alpha * (1 - (distOtherMouse / maxDistance)) * 0.3;
                ctx.strokeStyle = `rgba(168, 85, 255, ${lineAlpha})`;
                ctx.stroke();
              }
            }
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0 mix-blend-screen opacity-60"
    />
  );
};

export const CyberHUD = () => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <MemoryDump position="left" />
      <MemoryDump position="right" />
      <NeuralNetwork />
    </>
  );
};
