import { getProductsByCategory, getCategoryBySlug, getCategories } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((cat) => ({
    slug: cat.slug,
  }));
}

export default async function CategoriaSlugPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const catProducts = getProductsByCategory(slug);

  return (
    <div className="bg-[#0e0e0e] min-h-screen pb-32">
      <div className="border-b border-[#252626] bg-[#131313] py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex text-[#acabaa] text-xs font-mono tracking-widest uppercase items-center mb-8">
            <a href="/" className="hover:text-[#e7e5e5] transition-colors">Arpan Sur</a>
            <ChevronRight size={12} className="mx-2" />
            <a href="/categorias" className="hover:text-[#e7e5e5] transition-colors">Catalogo</a>
            <ChevronRight size={12} className="mx-2" />
            <span className="text-[#b5cad4]">{category.nombre}</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-[#e7e5e5] uppercase tracking-tighter leading-none mb-6">
            {category.nombre}
          </h1>
          <p className="text-xl text-[#acabaa] max-w-2xl font-medium tracking-tight border-l-2 border-[#1f2020] pl-6 py-2">
            {category.descripcion}
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-20">
        <div className="flex justify-between items-center mb-12 border-b border-[#1f2020] pb-6">
          <span className="uppercase text-xs font-mono tracking-widest text-[#767575] font-black">
            Mostrando {catProducts.length} productos disponibles
          </span>
        </div>
        {catProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {catProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="w-full bg-[#131313] border border-dashed border-[#252626] p-24 text-center">
            <p className="uppercase tracking-widest font-mono text-sm text-[#acabaa]">
              Sin stock disponible en esta division.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
