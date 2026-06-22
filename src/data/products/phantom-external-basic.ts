import { ProductData } from './types';

export const phantomExternalBasic: ProductData = {
  id: 'phantom-external-basic',
  slug: 'phantom-external-basic',
  name: 'Phantom External Basic',
  tagline: 'Visão além do alcance.',
  description: 'Arquitetura puramente externa que não toca na memória do jogo. Lê os dados em uma camada segura, oferecendo ESP e radar tático com zero hooks injetados. Ideal para contas main.',
  status: 'EM DESENVOLVIMENTO',
  isFlagship: false,
  games: ['Vários'],
  features: [
    'Overlay Externo Invisível (Stream Proof)',
    'ESP Completo (Box, Skeleton, HP)',
    'Radar 2D Tático',
    'Zero Memory Writing'
  ],
  plans: [
    { id: 'basic-week', name: 'Semanal', price: 'R$ 34,90' },
    { id: 'basic-month', name: 'Mensal', price: 'R$ 79,90' }
  ]
};
