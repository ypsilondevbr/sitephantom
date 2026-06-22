import { ProductData } from './types';

export const phantomTrick: ProductData = {
  id: 'phantom-trick',
  slug: 'phantom-trick',
  name: 'Phantom Trick',
  tagline: 'Operação de Entrada.',
  description: 'A porta de entrada para quem busca vantagens táticas sem comprometer a estabilidade do sistema. Focado em funções assistivas leves e de baixo risco heurístico.',
  status: 'UNDETECTED',
  isFlagship: false,
  games: ['Vários'],
  features: [
    'Funções Assistivas Base',
    'Injeção User-Mode Otimizada',
    'Bypass de Proteções Iniciais',
    'Interface Simplificada'
  ],
  plans: [
    { id: 'trick-week', name: 'Semanal', price: 'R$ 24,90' },
    { id: 'trick-month', name: 'Mensal', price: 'R$ 59,90' }
  ]
};
