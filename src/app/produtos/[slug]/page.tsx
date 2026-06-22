import { notFound } from 'next/navigation';
import { getProductBySlug, allProducts } from '@/data/products';
import { CyberNavbar } from '@/components/CyberNavbar/CyberNavbar';
import { CustomCursor } from '@/components/CustomCursor/CustomCursor';
import { ProductHeader } from '@/components/ProductDetails/ProductHeader';
import { ProductShowcase } from '@/components/ProductDetails/ProductShowcase';
import { ProductCheckout } from '@/components/ProductDetails/ProductCheckout';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  
  if (!product) {
    return { title: 'Produto Não Encontrado | Phantom Bypass' };
  }

  return {
    title: `${product.name} | Phantom Bypass`,
    description: product.description,
  };
}

// Generate static params for SSG
export function generateStaticParams() {
  return allProducts.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailsPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="relative w-full min-h-screen bg-background-main selection:bg-brand-primary selection:text-white pb-32">
      <CustomCursor />
      <CyberNavbar />
      
      {/* Immersive Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(124,0,255,0.05)_0%,transparent_50%)]" />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 pt-40">
        <ProductHeader product={product} />

        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* Main Content Area */}
          <div className="flex-1 w-full">
            <ProductShowcase product={product} />

            {/* Technical Specifications */}
            <div className="mb-12">
              <h3 className="font-syncopate font-bold text-white text-xl mb-6 uppercase tracking-widest border-l-4 border-brand-primary pl-4">
                Especificações Técnicas
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-black/40 border border-white/5 p-5 rounded">
                  <span className="block text-text-disabled text-xs font-mono uppercase mb-1">Engines Suportadas</span>
                  <span className="text-white font-syncopate text-sm tracking-wide">
                    {product.games.join(', ')}
                  </span>
                </div>
                <div className="bg-black/40 border border-white/5 p-5 rounded">
                  <span className="block text-text-disabled text-xs font-mono uppercase mb-1">SO Recomendado</span>
                  <span className="text-white font-syncopate text-sm tracking-wide">Windows 10/11</span>
                </div>
                <div className="bg-black/40 border border-white/5 p-5 rounded">
                  <span className="block text-text-disabled text-xs font-mono uppercase mb-1">Processador</span>
                  <span className="text-white font-syncopate text-sm tracking-wide">Intel / AMD Suportado</span>
                </div>
                <div className="bg-black/40 border border-white/5 p-5 rounded">
                  <span className="block text-text-disabled text-xs font-mono uppercase mb-1">Requisito Especial</span>
                  <span className="text-white font-syncopate text-sm tracking-wide">Secure Boot OFF</span>
                </div>
              </div>
            </div>

            {/* Deep Features List */}
            <div>
              <h3 className="font-syncopate font-bold text-white text-xl mb-6 uppercase tracking-widest border-l-4 border-brand-secondary pl-4">
                Módulos Integrados
              </h3>
              
              <ul className="space-y-3">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 bg-[#050508] border border-white/5 rounded">
                    <span className="text-brand-secondary mt-0.5">▹</span> 
                    <span className="text-text-secondary">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar / Checkout */}
          <div className="w-full lg:w-[400px] shrink-0">
            <ProductCheckout product={product} />
          </div>
        </div>
      </div>
    </main>
  );
}
