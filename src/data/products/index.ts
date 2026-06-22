import { phantomTrick } from './phantom-trick';
import { phantomExternalBasic } from './phantom-external-basic';
import { phantomExternalAdvanced } from './phantom-external-advanced';
import { phantomUefi } from './phantom-uefi';
import { ProductData } from './types';

// Exported in recommended hierarchical order
export const allProducts: ProductData[] = [
  phantomExternalAdvanced, // Flagship comes first
  phantomExternalBasic,
  phantomTrick,
  phantomUefi // Coming soon at the bottom
];

export * from './types';
export { 
  phantomTrick, 
  phantomExternalBasic, 
  phantomExternalAdvanced, 
  phantomUefi 
};

export const getProductBySlug = (slug: string) => {
  return allProducts.find((p) => p.slug === slug);
};
