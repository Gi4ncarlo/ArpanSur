'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { useQuote } from '@/context/QuoteContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { openQuoteModal } = useQuote();
  
  // Use generic industrial image related to category if not found
  const imageSrc = product.categoria === 'movimiento' ? '/images/mixer.webp' : '/images/hero-oven.webp';

  return (
    <div className="w-full bg-[#131313] border border-[#252626] group flex flex-col h-full hover:border-[#b5cad4] transition-all duration-300 relative z-0 overflow-hidden">
      {/* Availability indicator */}
      <div className="absolute top-4 left-4 z-20 bg-[#b5cad4] text-[#30434b] text-[10px] font-black uppercase px-2 py-0.5 font-mono">
        Ready for production
      </div>

      <div className="w-full aspect-[4/3] relative overflow-hidden bg-[#0a0a0a] transition-all group-hover:bg-transparent">
        <Image 
          src={imageSrc}
          alt={product.nombre}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale-[0.5] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent opacity-80 z-10" />
        
        {/* Monolith design details */}
        <div className="absolute left-6 bottom-6 w-12 h-1 bg-[#b5cad4] group-hover:w-16 transition-all duration-500 z-20"></div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow relative z-20">
        <div className="flex justify-between items-start mb-4">
          <span className="text-[#767575] uppercase text-[10px] font-bold tracking-[0.2em] font-mono border-b border-[#252626] pb-1">
            SKU: {product.id}
          </span>
          {product.destacado && (
            <span className="text-[#b5cad4] text-[10px] font-bold uppercase tracking-widest animate-pulse">● System Highlight</span>
          )}
        </div>

        <h3 className="text-xl font-extrabold text-[#e7e5e5] mb-3 uppercase leading-tight tracking-tight group-hover:text-[#b5cad4] transition-colors">{product.nombre}</h3>
        <p className="text-[#acabaa] text-sm leading-relaxed mb-6 line-clamp-2">{product.descripcionCorta}</p>
        
        {product.capacidad && (
          <div className="mb-6 flex gap-4 items-center bg-[#191a1a] p-4 border-l-2 border-[#b5cad4]">
            <span className="text-[10px] uppercase font-mono text-[#767575] font-black">Output Cap:</span>
            <span className="text-xs font-bold text-[#e7e5e5]">{product.capacidad}</span>
          </div>
        )}

        <div className="mt-auto pt-6 border-t border-[#1f2020] space-y-3">
          <button 
            type="button"
            onClick={() => openQuoteModal({ id: product.id, nombre: product.nombre })}
            className="block w-full text-center bg-[#b5cad4] border border-[#b5cad4] text-[#30434b] font-black uppercase text-xs py-4 hover:bg-transparent hover:text-[#b5cad4] transition-all tracking-widest cursor-pointer"
          >
            Requerir Cotización
          </button>
          <Link href={`/producto/${product.slug}`} className="block w-full text-center bg-transparent border border-[#484848] text-[#e7e5e5] font-black uppercase text-xs py-4 hover:border-[#b5cad4] hover:text-[#b5cad4] transition-all tracking-widest">
            Ficha Técnica
          </Link>
        </div>
      </div>
    </div>
  );
}
