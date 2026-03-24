'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Phone, LogOut, FileText, X, Tag, MessageCircle, BarChart3, Loader2, Calendar } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { generateQuotePDF } from '@/lib/pdf/generateQuote';
import { formatWhatsAppNumber, generateWhatsAppQuoteLink } from '@/lib/whatsapp/utils';

type LeadStatus = 'nuevo' | 'contactado' | 'cotizado' | 'cerrado' | 'perdido';

const STATUS_CONFIG: Record<LeadStatus, { label: string; color: string; bg: string; border: string }> = {
  nuevo:      { label: 'Nuevo',      color: '#e7e5e5', bg: '#1f2020', border: '#484848' },
  contactado: { label: 'Contactado', color: '#b5cad4', bg: '#192a33', border: '#30434b' },
  cotizado:   { label: 'Cotizado',   color: '#facc15', bg: '#2e2c14', border: '#716b1e' },
  cerrado:    { label: 'Cerrado',    color: '#22c55e', bg: '#142e14', border: '#1e7121' },
  perdido:    { label: 'Perdido',    color: '#ef4444', bg: '#2e1414', border: '#711e1e' }
};

export default function AdminLeadsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<any[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [quoteForm, setQuoteForm] = useState({ precioBase: 0, margen: 25, logistica: 0 });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) { router.push('/login'); return; }
      fetchLeads();
    });
  }, [router]);

  useEffect(() => {
    setFilteredLeads(
      activeFilter === 'todos' ? leads : leads.filter(l => l.estado === activeFilter)
    );
  }, [leads, activeFilter]);

  async function fetchLeads() {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('fecha', { ascending: false });
    if (!error && data) setLeads(data);
    setLoading(false);
  }

  const updateLeadStatus = async (id: string, newStatus: LeadStatus) => {
    setIsUpdating(id);
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from('leads')
      .update({ estado: newStatus, fecha: now })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Supabase UPDATE error:', error.message, error.details);
      alert(`Error al guardar: ${error.message}`);
    } else if (data) {
      // Reemplazamos el lead con el dato confirmado por la DB
      setLeads(prev =>
        prev.map(l => l.id === id ? data : l)
          .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
      );
    }
    setIsUpdating(null);
  };

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/login');
  }

  const handleGeneratePDF = async () => {
    if (!selectedLead) return;
    await generateQuotePDF({
      lead: selectedLead,
      producto: selectedLead.producto,
      precioBase: quoteForm.precioBase,
      margen: quoteForm.margen,
      logistica: quoteForm.logistica
    });
    if (selectedLead.estado !== 'cerrado' && selectedLead.estado !== 'cotizado')
      await updateLeadStatus(selectedLead.id, 'cotizado');
  };

  const handleWhatsAppQuote = async () => {
    if (!selectedLead) return;
    const finalPrice = quoteForm.precioBase + (quoteForm.precioBase * (quoteForm.margen / 100)) + quoteForm.logistica;
    const link = generateWhatsAppQuoteLink({
      phone: selectedLead.whatsapp,
      name: selectedLead.nombre,
      product: selectedLead.producto,
      price: finalPrice,
      location: selectedLead.localidad
    });
    if (selectedLead.estado !== 'cerrado' && selectedLead.estado !== 'cotizado')
      await updateLeadStatus(selectedLead.id, 'cotizado');
    window.open(link, '_blank');
  };

  if (loading) return (
    <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
      <Loader2 className="text-[#b5cad4] animate-spin" size={48} />
    </div>
  );

  const stats = {
    total: leads.length,
    nuevos: leads.filter(l => l.estado === 'nuevo').length,
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen pb-40 text-[#e7e5e5]">

      {/* ── Sticky Header ─────────────────────────────────── */}
      <div className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#252626] py-5 mb-10 shadow-2xl">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16 flex items-center justify-between gap-6">

          {/* Stats + Reportes */}
          <div className="flex items-center gap-8">
            <div className="flex gap-8 border-r border-[#252626] pr-8">
              <div>
                <span className="text-xs font-bold text-[#484848] uppercase block mb-1">Leads</span>
                <span className="text-4xl font-black">{stats.total}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-[#484848] uppercase block mb-1">Nuevos</span>
                <span className="text-4xl font-black text-[#b5cad4]">{stats.nuevos}</span>
              </div>
            </div>
            <button
              onClick={() => router.push('/admin/analytics')}
              className="flex items-center gap-3 bg-[#131313] border border-[#252626] px-6 py-3 text-sm font-black uppercase tracking-wider text-white hover:border-[#b5cad4] hover:bg-[#191a1a] transition-all cursor-pointer"
            >
              <BarChart3 size={18} className="text-[#b5cad4]" /> Reportes
            </button>
          </div>

          {/* Filtros */}
          <div className="flex bg-[#131313] border border-[#252626] overflow-hidden">
            {['todos', 'nuevo', 'contactado', 'cotizado', 'cerrado', 'perdido'].map(f => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className={`px-5 py-3 text-sm font-black uppercase tracking-wider cursor-pointer transition-all ${
                  activeFilter === f
                    ? 'bg-[#b5cad4] text-[#30434b]'
                    : 'text-[#767575] hover:text-white hover:bg-white/5'
                }`}>
                {f}
              </button>
            ))}
          </div>

          {/* Logout */}
          <button onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-black uppercase text-[#484848] hover:text-red-500 hover:scale-110 active:scale-90 transition-all cursor-pointer">
            <LogOut size={18} /> Salir
          </button>
        </div>
      </div>

      {/* ── Tabla de Leads ────────────────────────────────── */}
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16">

        {/* Cabecera tabla */}
        <div className="hidden lg:grid grid-cols-12 px-6 pb-4 text-xs font-black uppercase tracking-widest text-[#484848] border-b border-[#252626]">
          <div className="col-span-2 text-center">Estado</div>
          <div className="col-span-3 pl-8">Cliente</div>
          <div className="col-span-2 pl-8">Región</div>
          <div className="col-span-3 pl-8">Producto</div>
          <div className="col-span-2 text-right">Acciones</div>
        </div>

        <div className="space-y-4 mt-4">
          {filteredLeads.map(lead => {
            const cfg = STATUS_CONFIG[lead.estado as LeadStatus] || STATUS_CONFIG.nuevo;
            const isThisUpdating = isUpdating === lead.id;
            const fechaDate = lead.fecha ? new Date(lead.fecha) : null;

            return (
              <div key={lead.id}
                className={`bg-[#0e0e0e] border border-[#252626] lg:grid lg:grid-cols-12 lg:items-center hover:border-[#b5cad4]/40 transition-all group relative ${isThisUpdating ? 'opacity-50 pointer-events-none' : ''}`}>
                
                {/* Spinner overlay */}
                {isThisUpdating && (
                  <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/20">
                    <Loader2 className="animate-spin text-[#b5cad4]" size={28} />
                  </div>
                )}

                {/* ESTADO + FECHA */}
                <div className="lg:col-span-2 p-6 lg:border-r lg:border-[#252626] flex flex-col items-center gap-4">
                  <select
                    value={lead.estado}
                    onChange={e => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                    style={{ color: cfg.color, backgroundColor: cfg.bg, borderColor: cfg.border }}
                    className="w-full text-center text-sm font-black uppercase py-3 px-2 border outline-none cursor-pointer transition-all hover:brightness-125"
                  >
                    {Object.entries(STATUS_CONFIG).map(([v, c]) => (
                      <option key={v} value={v} className="bg-[#131313] text-white">{c.label}</option>
                    ))}
                  </select>

                  {fechaDate && (
                    <div className="flex flex-col items-center gap-0.5">
                      <div className="flex items-center gap-1 text-sm font-mono text-[#b5cad4]">
                        <Calendar size={12} />
                        {fechaDate.toLocaleDateString('es-AR')}
                      </div>
                      <div className="text-sm font-mono text-[#484848]">
                        {fechaDate.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })} hs
                      </div>
                      <span className="text-xs font-bold text-[#484848] uppercase mt-1">último mov.</span>
                    </div>
                  )}
                </div>

                {/* CLIENTE */}
                <div className="lg:col-span-3 px-8 py-6 lg:border-r lg:border-[#252626]">
                  <div className="text-xl font-black text-white uppercase mb-2 group-hover:text-[#b5cad4] transition-colors leading-tight">
                    {lead.nombre}
                  </div>
                  <div className="flex items-center gap-2 text-base font-mono text-[#767575]">
                    <Phone size={14} /> {lead.whatsapp}
                  </div>
                </div>

                {/* REGIÓN */}
                <div className="lg:col-span-2 px-8 lg:border-r lg:border-[#252626]">
                  <div className="text-lg font-black uppercase text-white">{lead.localidad}</div>
                  <div className="text-sm font-mono text-[#484848] uppercase">{lead.provincia}</div>
                </div>

                {/* PRODUCTO */}
                <div className="lg:col-span-3 px-8">
                  <div className="text-base font-bold text-[#acabaa] group-hover:text-white uppercase leading-snug transition-colors line-clamp-2">
                    {lead.producto}
                  </div>
                </div>

                {/* ACCIONES */}
                <div className="lg:col-span-2 p-6 flex flex-col gap-3">
                  <button
                    onClick={() => { setSelectedLead(lead); setIsModalOpen(true); }}
                    className="bg-[#b5cad4] text-[#30434b] py-4 text-sm font-black uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <FileText size={16} /> Cotizar
                  </button>
                  <button
                    onClick={() => window.open(`https://wa.me/${formatWhatsAppNumber(lead.whatsapp)}`, '_blank')}
                    className="border border-[#252626] text-[#767575] py-3 text-sm font-black uppercase tracking-wider hover:border-[#b5cad4]/50 hover:text-white hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle size={16} /> WhatsApp
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Modal de Cotización ───────────────────────────── */}
      {isModalOpen && selectedLead && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-6">
          <div className="bg-[#131313] border border-[#252626] w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-[#252626] flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-white uppercase">Preparar Cotización</h3>
                <p className="text-sm text-[#767575] font-mono mt-1 uppercase">Cliente: {selectedLead.nombre}</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-[#484848] hover:text-white transition-colors cursor-pointer">
                <X size={28} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="bg-black border-l-4 border-[#b5cad4] p-6">
                <span className="text-xs font-bold text-[#484848] uppercase block mb-2">Producto Solicitado</span>
                <span className="text-xl font-bold text-white uppercase">{selectedLead.producto}</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#767575] uppercase tracking-widest block mb-2">Precio Base ($)</label>
                  <input type="number" autoFocus value={quoteForm.precioBase || ''}
                    onChange={e => setQuoteForm({ ...quoteForm, precioBase: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-[#0a0a0a] border border-[#252626] p-5 text-3xl font-mono text-white outline-none focus:border-[#b5cad4] transition-all" placeholder="0" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#767575] uppercase tracking-widest block mb-2">Margen (%)</label>
                    <input type="number" value={quoteForm.margen}
                      onChange={e => setQuoteForm({ ...quoteForm, margen: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-[#0a0a0a] border border-[#252626] p-4 text-2xl font-mono text-white outline-none focus:border-[#b5cad4]" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[#767575] uppercase tracking-widest block mb-2">Logística ($)</label>
                    <input type="number" value={quoteForm.logistica || ''}
                      onChange={e => setQuoteForm({ ...quoteForm, logistica: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-[#0a0a0a] border border-[#252626] p-4 text-2xl font-mono text-white outline-none focus:border-[#b5cad4]" placeholder="0" />
                  </div>
                </div>
              </div>

              <div className="py-6 border-t border-[#252626]">
                <span className="text-sm font-bold text-[#767575] uppercase block mb-2">Total Final</span>
                <span className="text-6xl font-black text-[#b5cad4]">
                  $ {(quoteForm.precioBase + (quoteForm.precioBase * (quoteForm.margen / 100)) + quoteForm.logistica).toLocaleString('es-AR')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button onClick={handleGeneratePDF} disabled={quoteForm.precioBase <= 0}
                  className="bg-white text-black py-5 text-sm font-black uppercase hover:bg-[#b5cad4] hover:scale-105 transition-all cursor-pointer disabled:opacity-20">
                  Descargar PDF
                </button>
                <button onClick={handleWhatsAppQuote} disabled={quoteForm.precioBase <= 0}
                  className="bg-[#25D366] text-black py-5 text-sm font-black uppercase hover:bg-white hover:scale-105 transition-all cursor-pointer disabled:opacity-20">
                  Enviar WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
