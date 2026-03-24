export default function Footer() {
  return (
    <footer id="contacto" className="w-full bg-[#000000] text-[#acabaa] py-12 px-6 lg:px-12 mt-auto border-t border-[#1f2020]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-extrabold text-[#e7e5e5] tracking-tighter mb-4">ARPAN SUR</h2>
          <p className="text-sm font-medium leading-relaxed">
            Equipamiento para la industria panadera pesada. Precisión, durabilidad y rendimiento sin concesiones.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="uppercase text-sm font-bold text-[#e7e5e5] mb-2 tracking-wider">Categorías</h3>
          <a href="/categorias" className="text-sm hover:text-[#e7e5e5] transition-colors">Calor</a>
          <a href="/categorias" className="text-sm hover:text-[#e7e5e5] transition-colors">Movimiento</a>
          <a href="/categorias" className="text-sm hover:text-[#e7e5e5] transition-colors">Producción</a>
          <a href="/categorias" className="text-sm hover:text-[#e7e5e5] transition-colors">Insumos</a>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="uppercase text-sm font-bold text-[#e7e5e5] mb-2 tracking-wider">Contacto</h3>
          <p className="text-sm">industrial@arpansur.com</p>
          <p className="text-sm">+54</p>
          <p className="text-sm mt-4 uppercase font-bold text-[#484848]">Patagonia, Argentina</p>
        </div>
      </div>
      <div className="border-t border-[#131313] mt-12 pt-6 text-xs text-center uppercase tracking-widest text-[#484848]">
        © {new Date().getFullYear()} ARPAN SUR IND. Reservados todos los derechos.
      </div>
    </footer>
  );
}
