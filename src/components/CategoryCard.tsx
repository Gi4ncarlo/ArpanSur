import * as Icons from 'lucide-react';

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    description: string;
    icon: string;
  };
}

export default function CategoryCard({ category }: CategoryCardProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[category.icon] || Icons.HelpCircle;

  return (
    <a 
      href={`/categorias#${category.id}`} 
      className="group block w-full bg-[#131313] hover:bg-[#1f2020] transition-colors p-8 relative border-l-4 border-transparent hover:border-[#b5cad4]"
    >
      <div className="absolute top-4 right-4 text-[#484848] group-hover:text-[#b5cad4] transition-colors">
        <IconComponent size={32} strokeWidth={1.5} />
      </div>
      
      <div className="mt-12">
        <p className="text-[#acabaa] uppercase text-xs font-bold tracking-widest mb-2 font-mono">ID: {category.id.toUpperCase().substring(0, 4)}-{Math.floor(Math.random() * 900) + 100}</p>
        <h3 className="text-2xl font-extrabold text-[#e7e5e5] mb-4 uppercase tracking-tight">{category.name}</h3>
        <p className="text-[#acabaa] text-sm leading-relaxed max-w-xs">{category.description}</p>
      </div>
      
      <div className="mt-8 flex items-center text-[#b5cad4] font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        Ver Equipos
        <div className="w-4 h-[2px] bg-[#b5cad4] ml-2"></div>
      </div>
    </a>
  );
}
