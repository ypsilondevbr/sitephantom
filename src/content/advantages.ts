import { ComponentType } from "react";
import { ShieldCheck, EyeOff, RefreshCcw, Headphones, MonitorPlay, Zap } from "lucide-react";

export type FeatureData = {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  tag?: string;
};

export const advantagesContent: {
  title: string;
  subtitle: string;
  features: FeatureData[];
} = {
  title: "A Vantagem Phantom",
  subtitle: "Engenharia ofensiva aplicada ao cenário competitivo. Sem falsas promessas, apenas tecnologia indetectável.",
  features: [
    {
      id: "seguranca",
      title: "Segurança Anti-Cheat",
      description: "Arquitetura customizada e código 100% ofuscado. Ignora heurísticas e telemetria, mantendo sua conta blindada.",
      icon: ShieldCheck
    },
    {
      id: "codigo",
      title: "Execução Fantasma",
      description: "Ofuscação polimórfica e mutação de código diária. Nenhum hook em memória, nenhuma thread suspeita. Você é um espectro no sistema.",
      icon: EyeOff
    },
    {
      id: "suporte",
      title: "Suporte Operacional",
      description: "Setup remoto assistido por operadores qualificados e documentação técnica direta ao ponto. Surgiu problema? Nós contornamos.",
      icon: Headphones
    },
    {
      id: "atualizado",
      title: "Sincronia Zero-Day",
      description: "Engenharia reversa em tempo real a cada patch. Nossas offsets são atualizadas antes mesmo dos servidores do jogo voltarem ao ar.",
      icon: RefreshCcw
    },
    {
      id: "stream",
      title: "Bypass de Captura",
      description: "Intercepção de APIs de captura de tela. O overlay do ESP é limpo diretamente da VRAM — o seu chat vê gameplay limpo, só você vê o alvo.",
      icon: MonitorPlay,
      tag: "EM DESENVOLVIMENTO"
    },
    {
      id: "roda",
      title: "Compatibilidade Extrema",
      description: "Injeção fluida em Windows 10/11 e total suporte a virtualizadores/emuladores do mercado (Bluestacks, MSI, Gameloop).",
      icon: Zap
    }
  ]
};
