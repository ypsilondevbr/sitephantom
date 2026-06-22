import { ProductData } from './types';

export const phantomUefi: ProductData = {
  id: 'phantom-uefi',
  slug: 'phantom-uefi',
  name: 'Phantom UEFI',
  tagline: 'Hardware Level Bypass.',
  description: 'O ápice da tecnologia evasiva. Inicializado antes mesmo do sistema operacional carregar, operando na camada de placa-mãe. Completamente invisível para qualquer anti-cheat Ring-0.',
  status: 'COMING SOON',
  isFlagship: false, 
  games: ['EAC', 'BattlEye', 'Vanguard'],
  features: [
    'Execução pré-OS (Nível Bootloader)',
    'Acesso Absoluto sem Drivers detectáveis',
    'Spoofer Integrado a Nível de Hardware',
    'Segurança Máxima (Nível Campeonato)'
  ],
  plans: [
    { id: 'uefi-tba', name: 'Preços em breve', price: 'TBA' }
  ]
};
