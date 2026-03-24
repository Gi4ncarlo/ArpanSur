import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center bg-[#0e0e0e] border-b border-[#252626] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/hero-oven.webp"
          alt="Horno Industrial Arpan"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40 grayscale-[0.5]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e] via-[#0e0e0e]/80 to-transparent z-10" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-20">
        <div className="max-w-3xl">
          <p className="text-[#b5cad4] uppercase tracking-[0.2em] text-xs font-black mb-6 flex items-center gap-4">
            <span className="w-12 h-1 bg-[#b5cad4] block"></span>
            Serie Industrial 2026
          </p>
          <h1 className="text-6xl md:text-8xl font-black text-[#e7e5e5] leading-[0.85] tracking-tighter mb-10 uppercase">
            Equipamiento <br />
            <span className="text-[#b5cad4]">Profesional</span> para <br />
            Panadería
          </h1>
          <p className="text-xl md:text-3xl text-[#acabaa] mb-12 font-medium leading-snug max-w-xl">
            Maquinaria de alta carga diseñada para la industria del sur. 
            Robustez, precisión y rendimiento sin interrupciones.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link 
              href="/categorias"
              className="bg-[#b5cad4] text-[#30434b] font-black uppercase text-xl px-12 py-7 hover:bg-white transition-all flex items-center justify-center gap-6 group cursor-pointer shadow-2xl"
            >
              <span className="tracking-tighter">Solicitar Cotización</span>
              <div className="w-4 h-4 border-2 border-current group-hover:bg-current transition-colors rotate-45"></div>
            </Link>
            <Link 
              href="/categorias" 
              className="bg-transparent border border-[#484848] text-[#e7e5e5] font-black uppercase text-xl px-10 py-7 hover:border-[#b5cad4] hover:text-[#b5cad4] transition-all flex items-center justify-center cursor-pointer"
            >
              Ver Catálogo
            </Link>
          </div>
        </div>
      </div>
      
      {/* Absolute decorative element */}
      <div className="absolute right-12 bottom-12 z-20 hidden lg:block">
        <div className="flex flex-col items-end gap-3">
          <span className="text-xs font-mono text-[#767575] uppercase tracking-[0.3em]">Model Ref / AR-HPX-2026</span>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="w-5 h-1.5 bg-[#b5cad4] opacity-30"></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
