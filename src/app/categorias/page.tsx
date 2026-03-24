import { getCategories } from '@/lib/data';
import CategoryCard from '@/components/CategoryCard';
import { ChevronRight } from 'lucide-react';

export default function CategoriasPage() {
  const categories = getCategories();

  return (
    <div className="bg-[#0e0e0e] min-h-screen pb-32">
      {/* Header */}
      <div className="border-b border-[#252626] bg-[#131313] py-24 px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute left-0 right-0 bottom-0 top-0 overflow-hidden pointer-events-none opacity-20 z-0">
          <div className="w-[120%] h-[1px] bg-[#374952] rotate-[-7deg] absolute top-2/3 left-[-10%]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex text-[#acabaa] text-[10px] font-mono tracking-widest uppercase items-center mb-8">
            <a href="/" className="hover:text-[#e7e5e5] transition-colors">Arpan Sur</a>
            <ChevronRight size={12} className="mx-2" />
            <span className="text-[#b5cad4]">Catálogo Industrial</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-[#e7e5e5] uppercase tracking-tighter leading-[0.8] mb-12">
            Explore<br />Categorías
          </h1>
          
          <p className="text-xl md:text-3xl text-[#acabaa] max-w-2xl font-medium tracking-tight leading-tight">
            Maquinaria pesada clasificada según su función técnica en el proceso de panificación.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-24">
        {/* Grid of categories using global CategoryCard with real slugs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-[#252626] p-[2px] border border-[#252626]">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-transparent flex">
              <a 
                href={`/categorias/${cat.slug}`} 
                className="group block w-full bg-[#131313] hover:bg-[#1f2020] transition-colors p-10 relative border-l-4 border-transparent hover:border-[#b5cad4] min-h-[300px] flex flex-col justify-between"
              >
                <div className="text-[#484848] group-hover:text-[#b5cad4] transition-colors mb-8">
                  <span className="uppercase text-[10px] font-mono tracking-[0.3em] font-bold">Unidad de Línea</span>
                </div>
                
                <div>
                   <h3 className="text-3xl font-extrabold text-[#e7e5e5] mb-4 uppercase tracking-tighter leading-none group-hover:translate-x-2 transition-transform">{cat.nombre}</h3>
                   <p className="text-[#acabaa] text-sm leading-relaxed max-w-xs">{cat.descripcion}</p>
                </div>
                
                <div className="mt-8 flex items-center text-[#b5cad4] font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Explorar Equipos
                  <div className="w-8 h-[2px] bg-[#b5cad4] ml-2"></div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
