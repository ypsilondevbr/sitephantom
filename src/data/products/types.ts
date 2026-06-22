export type ProductStatus = 
  | 'ONLINE' 
  | 'UNDETECTED' 
  | 'UPDATING' 
  | 'MAINTENANCE' 
  | 'LIMITED' 
  | 'COMING SOON'
  | 'EM DESENVOLVIMENTO';

export type PricingPlan = {
  id: string;
  name: string; // Ex: 'Semanal', 'Mensal'
  price: string; // Ex: '$15.00'
  durationDays?: number;
};

export type ProductData = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  features: string[];
  games: string[];
  plans: PricingPlan[];
  isFlagship?: boolean; // Determines if it's the main featured product
};
