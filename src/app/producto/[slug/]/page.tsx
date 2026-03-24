import { getProductBySlug, getCategoryBySlug, getProducts } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ChevronRight, Ruler, Package, Info, CheckCircle } from 'lucide-react';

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
        
        {/* Breadcrumb */}
        <div className="flex text-[#acabaa] text-[10px] font-mono tracking-widest uppercase items-center mb-20">
          <a href="/" className="hover:text-[#e7e5e5] transition-colors">Arpan Sur</a>
          <ChevronRight size={12} className="mx-2" />
          <a href="/categorias" className="hover:text-[#e7e5e5] transition-colors">Catálogo</a>
          <ChevronRight size={12} className="mx-2" />
          <a href={`/categorias/${category?.slug}`} className="hover:text-[#e7e5e5] transition-colors">{category?.nombre}</a>
          <ChevronRight size={12} className="mx-2" />
          <span className="text-[#b5cad4] font-bold">{product.nombre}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-32">
          
          {/* Gallery Sidebar */}
          <div className="space-y-6">
            <div className="w-full bg-[#131313] aspect-square relative border-l-4 border-[#b5cad4] overflow-hidden flex items-center justify-center group">
              <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#374952 2px, transparent 2px), linear-gradient(90deg, #374952 2px, transparent 2px)', backgroundSize: '60px 60px' }}></div>
              
              <div className="relative z-10 w-3/4 h-3/4 bg-black/80 backdrop-blur-md border border-[#252626] flex flex-col items-center justify-center p-12 text-center text-[#acabaa]">
                <div className="w-24 h-[1px] bg-[#b5cad4] mb-8"></div>
                <p className="uppercase tracking-[0.4em] font-mono text-xs leading-relaxed">[Imagen Principal: {product.nombre.toUpperCase()}]</p>
                <p className="mt-8 text-[10px] font-mono uppercase text-[#767575] tracking-widest">Render Técnico v.2026</p>
              </div>
            </div>
          </div>
          
          {/* Details Content */}
          <div className="flex flex-col pt-4">
            <div className="mb-10 flex items-center justify-between">
              <span className="text-[#acabaa] uppercase text-[10px] font-black tracking-[0.3em] font-mono border-b border-[#252626] pb-2">
                SKU: {product.id}
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-10 leading-[0.8]">
              {product.nombre}
            </h1>
            
            <div className="bg-[#131313] border border-[#1f2020] p-10 mb-12">
               <div className="text-xs uppercase font-black tracking-widest text-[#b5cad4] mb-4 flex items-center gap-2">
                 <Info size={14} /> Concepto de producto
               </div>
               <p className="text-xl text-[#acabaa] font-medium leading-tight">
                 {product.descripcionLarga}
               </p>
            </div>
            
            {/* Specs Grid */}
            <div className="mb-12">
              <h3 className="uppercase tracking-[0.3em] font-mono text-xs text-[#b5cad4] mb-8 font-black pb-4 border-b border-[#252626] flex items-center gap-3">
                <Package size={16} /> Ficha de Especificaciones
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-[2px] bg-[#252626] border border-[#252626]">
                {product.especificaciones.map((feature, idx) => {
                  const [label, value] = feature.includes(':') ? feature.split(':') : [feature, "OK"];
                  return (
                    <li key={idx} className="bg-[#0e0e0e] p-6 flex flex-col">
                      <span className="text-[10px] uppercase font-black text-[#767575] font-mono mb-2 tracking-widest">{label.trim()}</span>
                      <span className="text-sm font-bold text-[#e7e5e5] uppercase tracking-tight">{value.trim()}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-4 border-l-2 border-[#b5cad4] pl-6 py-2">
                <div className="text-[10px] uppercase font-black tracking-widest text-[#767575] flex items-center gap-2">
                  <CheckCircle size={12} /> Ámbito de Aplicación
                </div>
                <p className="text-sm text-[#acabaa] uppercase font-bold tracking-tight">{product.aplicacion}</p>
              </div>
            </div>
            
            <button className="w-full bg-[#b5cad4] text-[#30434b] font-black uppercase text-xl px-12 py-6 hover:bg-gradient-to-br hover:from-[#b5cad4] hover:to-[#374952] hover:text-[#e7e5e5] transition-all flex items-center justify-between group">
              <span className="tracking-tighter">Solicitar Cotización</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
