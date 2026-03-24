'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <nav className="w-full h-20 bg-[#131313] border-b border-[#252626] flex items-center justify-between px-6 lg:px-12 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-2xl font-extrabold text-[#e7e5e5] tracking-tighter hover:text-[#b5cad4] transition-colors cursor-pointer">
          ARPAN SUR
        </Link>
        {isAdmin && (
          <div className="ml-4 px-2 py-0.5 border border-[#b5cad4]/30 text-[#b5cad4] text-[10px] font-black uppercase tracking-widest bg-[#b5cad4]/5">
            Admin Panel
          </div>
        )}
      </div>

      {!isAdmin && (
        <>
          <div className="hidden md:flex gap-8 items-center font-bold">
            <Link href="/" className="font-bold text-xs uppercase text-[#acabaa] hover:text-[#e7e5e5] transition-colors cursor-pointer">Inicio</Link>
            <Link href="/categorias" className="font-bold text-xs uppercase text-[#acabaa] hover:text-[#e7e5e5] transition-colors cursor-pointer">Categorías</Link>
            <Link href="/#contacto" className="bg-[#b5cad4] text-[#30434b] font-black uppercase text-xs px-8 py-3 hover:bg-white transition-all cursor-pointer shadow-lg shadow-[#b5cad4]/5 flex items-center justify-center">
              Contacto
            </Link>
          </div>
          <button className="md:hidden text-[#acabaa] hover:text-[#e7e5e5] cursor-pointer">
            <Menu size={28} />
          </button>
        </>
      )}

      {isAdmin && (
         <div className="hidden md:block text-[10px] font-mono text-[#484848] uppercase tracking-[0.5em]">
            Modo Gestión Activo
         </div>
      )}
    </nav>
  );
}
