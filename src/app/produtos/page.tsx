import { CyberNavbar } from '@/components/CyberNavbar/CyberNavbar';
import { CustomCursor } from '@/components/CustomCursor/CustomCursor';
import { ProductsBackground } from '@/components/Products/ProductsBackground';
import { ProductsHero } from '@/components/Products/ProductsHero';
import { ProductCard } from '@/components/Products/ProductCard';
import { allProducts } from '@/data/products';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Produtos | Phantom Bypass',
  description: 'Catálogo oficial de ferramentas de engenharia ofensiva da Phantom. Bypasses avançados para jogos competitivos.',
};

export default function ProductsPage() {
  return (
    <main className="relative w-full min-h-screen bg-background-main selection:bg-brand-primary selection:text-white pb-32">
      <CustomCursor />
      <CyberNavbar />
      
      {/* Background Cyber imersivo */}
      <ProductsBackground />

      {/* Hero Exclusivo da Página */}
      <ProductsHero />

      {/* Grid de Produtos */}
      <section className="relative z-10 w-full max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index} 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
