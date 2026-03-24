import HeroSection from '@/components/HeroSection';
import CategoryCard from '@/components/CategoryCard';
import { getCategories } from '@/lib/data';
import { ArrowRight, ChevronRight, BarChart3, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const categories = getCategories();

  return (
    <>
      <HeroSection />

      {/* Categories Section */}
      <section className="bg-[#0e0e0e] py-32 px-6 lg:px-12 border-b border-[#252626]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 pb-8 border-b-2 border-[#1f2020]">
            <div className="max-w-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#acabaa] mb-6 flex items-center gap-3 font-black">
                <span className="w-10 h-0.5 bg-[#b5cad4]"></span> 01 | Unidades de Procesamiento
              </p>
              <h2 className="text-5xl lg:text-7xl font-black text-[#e7e5e5] uppercase tracking-tighter leading-[0.8]">
                Infraestructura<br />Industrial
              </h2>
            </div>
            <Link href="/categorias" className="mt-8 md:mt-0 flex items-center text-[#b5cad4] font-black text-xs uppercase tracking-[0.2em] group border-b-2 border-transparent hover:border-[#b5cad4] pb-2 transition-all">
              Catálogo de Soluciones <ArrowRight className="ml-4 transition-transform group-hover:translate-x-3" size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-[#1f2020] p-[2px] border border-[#252626]">
            {categories.map((cat) => (
              <a 
                key={cat.id}
                href={`/categorias/${cat.slug}`} 
                className="group block w-full bg-[#131313] hover:bg-[#1f2020] transition-all duration-300 p-10 relative border-l-4 border-transparent hover:border-[#b5cad4]"
              >
                <div className="flex flex-col h-full justify-between min-h-[140px]">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#767575] font-black">Ref: SEC-0{cat.id}</span>
                    <h3 className="text-3xl font-extrabold text-[#e7e5e5] mt-4 uppercase tracking-tighter group-hover:translate-x-2 transition-transform">{cat.nombre}</h3>
                  </div>
                  
                  <div className="mt-8 flex items-center text-[#b5cad4] font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Desplegar Modelos
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Section */}
      <section className="bg-gradient-to-b from-[#131313] to-[#0e0e0e] py-40 px-6 lg:px-12 relative overflow-hidden">
        {/* Technical background elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none select-none">
          <div className="w-full h-full border-l border-t border-[#b5cad4] rotate-45 transform translate-x-1/2"></div>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#acabaa] mb-8 font-black">02 | Engineering Standards</p>
          <h2 className="text-4xl md:text-6xl font-black text-[#e7e5e5] uppercase mb-12 leading-[0.9] tracking-tighter max-w-4xl">
            Ingeniería de alta carga para la panificación regional
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full mt-12 mb-20 text-left">
            <div className="bg-[#1f2020] p-10 border-l border-t border-[#b5cad4]/20 group hover:border-[#b5cad4] transition-colors">
              <Zap className="text-[#b5cad4] mb-8" size={32} />
              <h4 className="text-xl font-bold uppercase mb-4 text-[#e7e5e5]">Rendimiento</h4>
              <p className="text-[#acabaa] text-sm leading-relaxed">Ciclos de producción continua sin degradación de componentes bajo demanda extrema.</p>
            </div>
            <div className="bg-[#1f2020] p-10 border-l border-t border-[#b5cad4]/20 group hover:border-[#b5cad4] transition-colors">
              <ShieldCheck className="text-[#b5cad4] mb-8" size={32} />
              <h4 className="text-xl font-bold uppercase mb-4 text-[#e7e5e5]">Fiabilidad</h4>
              <p className="text-[#acabaa] text-sm leading-relaxed">Garantía de servicio técnico regional 24/7. El tiempo de inactividad es inaceptable.</p>
            </div>
            <div className="bg-[#1f2020] p-10 border-l border-t border-[#b5cad4]/20 group hover:border-[#b5cad4] transition-colors">
              <BarChart3 className="text-[#b5cad4] mb-8" size={32} />
              <h4 className="text-xl font-bold uppercase mb-4 text-[#e7e5e5]">Escalabilidad</h4>
              <p className="text-[#acabaa] text-sm leading-relaxed">Sistemas modulares listos para integrarse en líneas de producción automatizadas.</p>
            </div>
          </div>

          <p className="text-xl text-[#acabaa] mb-16 font-medium leading-relaxed max-w-3xl">
            En Arpan Sur proveemos maquinaria robusta y eficiente para la industria panadera, garantizando precisión técnica y soporte post-venta en toda la Patagonia.
          </p>

          <div className="flex flex-col sm:flex-row gap-16 sm:items-center">
            <div className="flex flex-col items-start gap-1">
              <span className="text-6xl font-black text-[#e7e5e5] font-mono tracking-tighter">53+</span>
              <span className="uppercase text-[10px] font-black tracking-widest text-[#767575] border-t border-[#252626] pt-2 w-full text-left">Años de Trayectoria</span>
            </div>
            <div className="flex flex-col items-start gap-1">
              <span className="text-6xl font-black text-[#b5cad4] font-mono tracking-tighter">24/7</span>
              <span className="uppercase text-[10px] font-black tracking-widest text-[#767575] border-t border-[#252626] pt-2 w-full text-left">Soporte</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
