const fs = require('fs');
const path = require('path');

const categoriaContent = `import { getProductsByCategory, getCategoryBySlug, getCategories } from '@/lib/data';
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
`;

const productoContent = `import { getProductBySlug, getCategoryBySlug, getProducts } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ChevronRight, Package, Info, CheckCircle } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductoSlugPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.categoria);

  return (
    <div className="bg-[#000000] min-h-screen text-[#e7e5e5] pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20">
        <div className="flex text-[#acabaa] text-xs font-mono tracking-widest uppercase items-center mb-20">
          <a href="/" className="hover:text-[#e7e5e5] transition-colors">Arpan Sur</a>
          <ChevronRight size={12} className="mx-2" />
          <a href="/categorias" className="hover:text-[#e7e5e5] transition-colors">Catalogo</a>
          <ChevronRight size={12} className="mx-2" />
          <a href={'/categorias/' + category?.slug} className="hover:text-[#e7e5e5] transition-colors">{category?.nombre}</a>
          <ChevronRight size={12} className="mx-2" />
          <span className="text-[#b5cad4] font-bold">{product.nombre}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-32">
          <div className="space-y-6">
            <div className="w-full bg-[#131313] aspect-square relative border-l-4 border-[#b5cad4] overflow-hidden flex items-center justify-center">
              <div className="relative z-10 w-3/4 h-3/4 bg-black/80 backdrop-blur-md border border-[#252626] flex flex-col items-center justify-center p-12 text-center text-[#acabaa]">
                <div className="w-24 h-px bg-[#b5cad4] mb-8"></div>
                <p className="uppercase tracking-widest font-mono text-xs">Imagen Principal</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col pt-4">
            <span className="text-[#acabaa] uppercase text-xs font-black tracking-widest font-mono border-b border-[#252626] pb-2 mb-10">
              SKU: {product.id}
            </span>
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-10 leading-none">
              {product.nombre}
            </h1>
            <div className="bg-[#131313] border border-[#1f2020] p-10 mb-12">
              <div className="text-xs uppercase font-black tracking-widest text-[#b5cad4] mb-4 flex items-center gap-2">
                <Info size={14} /> Descripcion
              </div>
              <p className="text-xl text-[#acabaa] font-medium leading-snug">{product.descripcionLarga}</p>
            </div>
            <div className="mb-12">
              <h3 className="uppercase tracking-widest font-mono text-xs text-[#b5cad4] mb-8 font-black pb-4 border-b border-[#252626] flex items-center gap-3">
                <Package size={16} /> Especificaciones
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#252626] border border-[#252626]">
                {product.especificaciones.map((feature, idx) => {
                  const parts = feature.split(':');
                  const label = parts[0];
                  const value = parts.slice(1).join(':') || 'OK';
                  return (
                    <li key={idx} className="bg-[#0e0e0e] p-6 flex flex-col">
                      <span className="text-xs uppercase font-black text-[#767575] font-mono mb-2">{label.trim()}</span>
                      <span className="text-sm font-bold text-[#e7e5e5] uppercase">{value.trim()}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mb-12 flex flex-col gap-4 border-l-2 border-[#b5cad4] pl-6 py-2">
              <div className="text-xs uppercase font-black tracking-widest text-[#767575] flex items-center gap-2">
                <CheckCircle size={12} /> Aplicacion
              </div>
              <p className="text-sm text-[#acabaa] uppercase font-bold">{product.aplicacion}</p>
            </div>
            <button className="w-full bg-[#b5cad4] text-[#30434b] font-black uppercase text-xl px-12 py-6 flex items-center justify-between">
              <span>Solicitar Cotizacion</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync(
  path.join('src', 'app', 'categorias', '[slug]', 'page.tsx'),
  categoriaContent,
  'utf8'
);
console.log('categorias/[slug]/page.tsx written');

fs.mkdirSync(path.join('src', 'app', 'producto', '[slug]'), { recursive: true });
fs.writeFileSync(
  path.join('src', 'app', 'producto', '[slug]', 'page.tsx'),
  productoContent,
  'utf8'
);
console.log('producto/[slug]/page.tsx written');
