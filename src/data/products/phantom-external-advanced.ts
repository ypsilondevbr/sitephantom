import { ProductData } from './types';

export const phantomExternalAdvanced: ProductData = {
  id: 'phantom-external-advanced',
  slug: 'phantom-external-advanced',
  name: 'Phantom External Advanced',
  tagline: 'O Arsenal Completo.',
  description: 'Poder absoluto rodando externamente. Além das funções visuais do Basic, integra um Aimbot safe e humanização para evitar banimentos por overwatch/reports.',
  status: 'EM DESENVOLVIMENTO',
  isFlagship: true, // Produto de maior qualidade atual
  games: ['Vários'],
  features: [
    'Tudo do pacote Basic',
    'Aimbot Safe Humanizado',
    'RCS (Recoil Control System)',
    'Memory Reading via Driver Assinado',
    'Prioridade no Suporte'
  ],
  plans: [
    { id: 'adv-week', name: 'Semanal', price: 'R$ 49,90' },
    { id: 'adv-month', name: 'Mensal', price: 'R$ 119,90' },
    { id: 'adv-lifetime', name: 'Lifetime', price: 'R$ 399,90' }
  ]
};
