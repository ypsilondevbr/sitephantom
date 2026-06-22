export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqContent = {
  title: "Perguntas Frequentes",
  subtitle: "Tudo o que você precisa saber sobre a operação e segurança da Phantom.",
  questions: [
    {
      id: "q1",
      question: "Existe risco de banimento (HWID)?",
      answer: "Nenhuma ferramenta externa é 100% livre de riscos se você abusar da interface (jogar de forma óbvia). No entanto, em nível de detecção de software, nossa arquitetura opera com ofuscação polimórfica que torna as assinaturas invisíveis para os anti-cheats atuais. A sua segurança é a nossa métrica principal."
    },
    {
      id: "q2",
      question: "Quais versões do Windows são suportadas?",
      answer: "A injeção é compatível e otimizada nativamente para Windows 10 e Windows 11 (todas as builds recentes). Sem necessidade de desativar recursos essenciais de segurança do sistema operacional."
    },
    {
      id: "q3",
      question: "Sou iniciante, vou conseguir configurar?",
      answer: "Sim. O processo foi reduzido a poucos cliques. Além disso, fornecemos documentação em vídeo, tutoriais rápidos e assistência remota dedicada através do nosso Discord caso você encontre qualquer barreira técnica."
    },
    {
      id: "q4",
      question: "O que acontece quando o jogo atualiza?",
      answer: "Nosso sistema possui sincronização Zero-Day. Em micro-patches, as offsets são atualizadas na nuvem automaticamente e você não precisa fazer nada. Em major updates, nosso time de engenharia reversa reestabelece a operação em poucas horas."
    },
    {
      id: "q5",
      question: "Como o Bypass de Captura (Stream Proof) funciona?",
      answer: "O renderizador visual atua numa camada isolada. Softwares de gravação (OBS, Discord, XSplit, Shadowplay) capturam o frame-buffer original do jogo, enquanto o overlay da Phantom é desenhado exclusivamente no seu monitor físico."
    }
  ]
};
