'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import { 
  TrendingUp, BarChart3, MapPin, Package, Target, 
  ArrowLeft, ChevronRight, Activity, PieChart, 
  CheckCircle2, XCircle, Clock
} from 'lucide-react';
import { 
  getStats, 
  getTopProducts, 
  getLeadsByProvince, 
  getTopLocations,
  getLeadsByStatus,
  Lead 
} from '@/lib/analytics/utils';

export default function AdminAnalyticsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) { router.push('/login'); return; }
      fetchLeads();
    });
  }, []);

  async function fetchLeads() {
    const { data, error } = await supabase
      .from('leads')
      .select('*');
    if (!error && data) setLeads(data);
    setLoading(false);
  }

  if (loading) return (
    <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
      <div className="text-[#b5cad4] font-mono text-lg uppercase tracking-widest animate-pulse">Analizando Datos Industriales...</div>
    </div>
  );

  const stats = getStats(leads);
  const products = getTopProducts(leads);
  const provinces = getLeadsByProvince(leads);
  const locations = getTopLocations(leads);
  const statuses = getLeadsByStatus(leads);

  return (
    <div className="bg-[#0a0a0a] min-h-screen pb-40 text-[#e7e5e5]">
      
      {/* Sub-Header Navigation */}
      <div className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-[#1f2020] py-6 px-10">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
             <button onClick={() => router.push('/admin/leads')} className="bg-[#131313] border border-[#252626] p-3 text-[#767575] hover:text-white transition-all"><ArrowLeft size={18} /></button>
             <h1 className="text-2xl font-black uppercase tracking-tighter">Reporte <span className="text-[#b5cad4]">Inteligencia</span></h1>
          </div>
          <div className="flex gap-4">
             <div className="text-[10px] bg-[#b5cad4]/10 text-[#b5cad4] px-4 py-2 border border-[#b5cad4]/20 uppercase font-black tracking-widest">
               Actualizado: {new Date().toLocaleTimeString()}
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-10 pt-16 space-y-12">
        
        {/* TOP CARDS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Consultas" value={stats.total} icon={<Activity className="text-[#b5cad4]" />} subtitle="Consultas acumuladas" />
          <StatCard title="Ventas Cerradas" value={stats.cerrados} icon={<CheckCircle2 className="text-green-500" />} subtitle="Operaciones finalizadas" />
          <StatCard title="Tasa Conversión" value={`${stats.conversionRate}%`} icon={<Target className="text-yellow-500" />} subtitle="Eficiencia de ventas" />
          <StatCard title="Bajo Cotización" value={stats.cotizados} icon={<Clock className="text-[#b5cad4]" />} subtitle="Oportunidades abiertas" />
        </div>

        {/* MIDDLE SECTION: PRODUCTS & PROVINCES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-10">
          
          {/* Top Products Ranking */}
          <div className="bg-[#0e0e0e] border border-[#1f2020] p-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-[#1f2020] p-3 border border-[#252626]"><Package size={24} className="text-[#b5cad4]" /></div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Equipos Más <span className="text-[#b5cad4]">Consultados</span></h3>
            </div>
            <div className="space-y-6">
              {products.length > 0 ? products.map((p, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold uppercase">
                    <span className="text-[#acabaa]">{idx + 1}. {p.name}</span>
                    <span className="text-white font-mono">{p.count} leads</span>
                  </div>
                  <div className="h-2 bg-[#131313] border border-[#252626] overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#30434b] to-[#b5cad4] transition-all duration-1000"
                      style={{ width: `${(p.count / Math.max(...products.map(x => x.count))) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )) : <EmptyState text="Sin datos de productos" />}
            </div>
          </div>

          {/* Leads by Province */}
          <div className="bg-[#0e0e0e] border border-[#1f2020] p-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-[#1f2020] p-3 border border-[#252626]"><MapPin size={24} className="text-[#b5cad4]" /></div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Demanda por <span className="text-[#b5cad4]">Provincia</span></h3>
            </div>
            <div className="space-y-6">
              {provinces.length > 0 ? provinces.map((p, idx) => (
                <div key={idx} className="flex items-center gap-6">
                  <div className="w-40 text-xs font-black uppercase tracking-widest text-[#767575]">{p.name}</div>
                  <div className="flex-1 h-2 bg-[#131313] border border-[#252626] relative">
                    <div 
                      className="absolute left-0 top-0 h-full bg-[#e7e5e5] transition-all duration-1000"
                      style={{ width: `${(p.count / Math.max(...provinces.map(x => x.count))) * 100}%` }}
                    ></div>
                  </div>
                  <div className="w-16 text-right text-lg font-black">{p.count}</div>
                </div>
              )) : <EmptyState text="Sin datos de provincias" />}
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: LOCATIONS & PIPELINE */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-10">
           
           {/* Top Locations - Zonas Calientes */}
           <div className="lg:col-span-1 bg-[#0e0e0e] border border-[#1f2020] p-10">
              <div className="flex items-center justify-between mb-10">
                 <h4 className="text-xl font-black uppercase tracking-tight">Zonas <span className="text-[#b5cad4]">Calientes</span></h4>
                 <TrendingUp size={20} className="text-[#b5cad4]" />
              </div>
              <div className="space-y-4">
                {locations.map((loc, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-[#131313] p-5 border border-[#1f2020] hover:border-[#b5cad4]/30 transition-all">
                     <div>
                       <div className="text-sm font-black uppercase text-white">{loc.name.split(',')[0]}</div>
                       <div className="text-[10px] font-mono text-[#767575] uppercase">{loc.name.split(',')[1]}</div>
                     </div>
                     <span className="text-2xl font-black text-[#b5cad4]">{loc.count}</span>
                  </div>
                ))}
              </div>
           </div>

           {/* Pipeline Visualización */}
           <div className="lg:col-span-2 bg-[#0e0e0e] border border-[#1f2020] p-10">
              <div className="flex items-center justify-between mb-10">
                 <h4 className="text-xl font-black uppercase tracking-tight">Funnel <span className="text-[#b5cad4]">Operativo</span></h4>
                 <BarChart3 size={20} className="text-[#b5cad4]" />
              </div>
              <div className="h-64 flex items-end justify-between gap-4 border-b border-[#1f2020] pb-2 px-10">
                {statuses.map((s, idx) => (
                  <div key={idx} className="group relative flex-1 flex flex-col items-center">
                    <div className="mb-2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-all text-[#b5cad4]">{s.count}</div>
                    <div 
                      className={`w-full transition-all duration-1000 ${
                        s.name === 'cerrado' ? 'bg-green-500' : s.name === 'perdido' ? 'bg-red-500' : 'bg-[#30434b]'
                      }`}
                      style={{ height: `${(s.count / Math.max(...statuses.map(x => x.count)) || 1) * 200}px` }}
                    ></div>
                    <div className="mt-4 text-[10px] font-black uppercase tracking-widest text-[#767575] rotate-[-20deg] origin-left pt-2 whitespace-nowrap">{s.name}</div>
                  </div>
                ))}
              </div>
           </div>

        </div>

      </div>
    </div>
  );
}

function StatCard({ title, value, icon, subtitle }: any) {
  return (
    <div className="bg-[#0e0e0e] border border-[#1f2020] p-10 hover:border-[#b5cad4]/40 transition-all group">
      <div className="flex justify-between mb-6">
        <span className="text-[10px] font-black font-mono text-[#767575] uppercase tracking-[0.2em]">{title}</span>
        {icon}
      </div>
      <div className="text-6xl font-black text-white mb-2 leading-none">{value}</div>
      <div className="text-xs font-mono text-[#484848] uppercase tracking-widest">{subtitle}</div>
    </div>
  );
}

function EmptyState({ text }: any) {
  return (
    <div className="py-20 text-center text-[#484848] uppercase font-mono tracking-widest text-xs border border-dashed border-[#1f2020]">
      {text}
    </div>
  );
}
