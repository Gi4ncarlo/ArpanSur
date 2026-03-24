'use client';

import { useQuote } from '@/context/QuoteContext';
import { X, CheckCircle, ExternalLink, MapPin, Send, MessageCircle, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

const PROVINCIAS = ['La Pampa', 'Río Negro', 'Neuquén', 'Otra provincia'] as const;

export default function QuoteModal() {
  const { isOpen, closeQuoteModal, selectedProduct } = useQuote();
  const [formData, setFormData] = useState({
    nombre: '',
    razonSocial: '',
    provincia: '',
    localidad: '',
    whatsapp: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'redirect' | 'error'>('idle');

  // Clear data when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setFormData({ nombre: '', razonSocial: '', provincia: '', localidad: '', whatsapp: '' });
        setStatus('idle');
      }, 300);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    if (formData.provincia === 'Otra provincia') {
      setTimeout(() => setStatus('redirect'), 800);
      return;
    }

    try {
      const { error } = await supabase
        .from('leads')
        .insert([
          {
            nombre: formData.nombre,
            razon_social: formData.razonSocial,
            provincia: formData.provincia,
            localidad: formData.localidad,
            whatsapp: formData.whatsapp,
            producto: selectedProduct?.nombre,
            producto_slug: selectedProduct?.id,
            estado: 'nuevo'
          }
        ]);

      if (error) throw error;
      setStatus('success');
    } catch (err) {
      console.error('Error saving lead:', err);
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer transition-opacity" 
        onClick={closeQuoteModal} 
      />
      
      <div className="relative w-full max-w-2xl bg-[#0e0e0e] border border-[#252626] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden zoom-in-95 animate-in duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-8 border-b border-[#252626] bg-[#131313]">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase text-[#b5cad4] tracking-widest mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#b5cad4] rotate-45" /> Quote System v.3.0
            </span>
            <h2 className="text-3xl font-black text-[#e7e5e5] uppercase tracking-tighter">
              Solicitar <span className="text-[#b5cad4]">Cotización</span>
            </h2>
          </div>
          <button 
            onClick={closeQuoteModal}
            className="p-3 bg-transparent border border-[#484848] text-[#acabaa] hover:bg-[#b5cad4] hover:text-[#30434b] transition-all"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-8 lg:p-12 custom-scrollbar">
          
          {status === 'idle' || status === 'submitting' ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Product Info (ReadOnly) */}
              <div className="bg-[#131313] border-l-4 border-[#b5cad4] p-6 mb-10">
                <span className="text-[10px] uppercase font-black text-[#767575] tracking-widest mb-2 block">Producto de consulta</span>
                <p className="text-xl font-bold text-[#e7e5e5] uppercase tracking-tight">{selectedProduct?.nombre || 'Seleccione un producto'}</p>
                <p className="text-[#767575] font-mono text-xs mt-1">ID-REF: {selectedProduct?.id || '---'}</p>
              </div>

              {/* Grid Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-[#acabaa] tracking-widest">Nombre Completo *</label>
                   <input 
                    required 
                    type="text"
                    value={formData.nombre}
                    onChange={e => setFormData({...formData, nombre: e.target.value})}
                    placeholder="Escriba su nombre..."
                    className="w-full bg-[#191a1a] border border-[#252626] p-4 text-[#e7e5e5] placeholder:text-[#363737] focus:outline-none focus:border-[#b5cad4] transition-colors"
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-[#acabaa] tracking-widest">Empresa / Razón Social</label>
                   <input 
                    type="text"
                    value={formData.razonSocial}
                    onChange={e => setFormData({...formData, razonSocial: e.target.value})}
                    placeholder="Nombre legal (opcional)"
                    className="w-full bg-[#191a1a] border border-[#252626] p-4 text-[#e7e5e5] placeholder:text-[#363737] focus:outline-none focus:border-[#b5cad4] transition-colors"
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-[#acabaa] tracking-widest">WhatsApp / Contacto *</label>
                   <div className="relative">
                     <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#767575] font-mono">+54</span>
                     <input 
                      required 
                      type="tel"
                      value={formData.whatsapp}
                      onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                      placeholder="11 0000 0000"
                      className="w-full bg-[#191a1a] border border-[#252626] p-4 pl-14 text-[#e7e5e5] placeholder:text-[#363737] focus:outline-none focus:border-[#b5cad4] transition-colors"
                     />
                   </div>
                </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-[#acabaa] tracking-widest">Provincia *</label>
                   <select 
                    required
                    value={formData.provincia}
                    onChange={e => setFormData({...formData, provincia: e.target.value})}
                    className="w-full bg-[#191a1a] border border-[#252626] p-4 text-[#e7e5e5] focus:outline-none focus:border-[#b5cad4] transition-colors appearance-none cursor-pointer"
                   >
                     <option value="" disabled>Seleccione ubicación...</option>
                     {PROVINCIAS.map(p => <option key={p} value={p}>{p}</option>)}
                   </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                   <label className="text-[10px] font-black uppercase text-[#acabaa] tracking-widest">Localidad *</label>
                   <input 
                    required 
                    type="text"
                    value={formData.localidad}
                    onChange={e => setFormData({...formData, localidad: e.target.value})}
                    placeholder="Ej: Neuquén Capital, Santa Rosa, etc."
                    className="w-full bg-[#191a1a] border border-[#252626] p-4 text-[#e7e5e5] placeholder:text-[#363737] focus:outline-none focus:border-[#b5cad4] transition-colors"
                   />
                </div>
              </div>

              <div className="pt-8 flex flex-col gap-4">
                <button 
                  disabled={status === 'submitting'}
                  className="w-full bg-[#b5cad4] text-[#30434b] font-black uppercase text-xl py-6 flex items-center justify-center gap-4 hover:bg-gradient-to-br hover:from-[#b5cad4] hover:to-[#374952] hover:text-[#e7e5e5] transition-all group disabled:opacity-50"
                >
                  <span className="tracking-tighter">{status === 'submitting' ? 'PROCESANDO SOLICITUD...' : 'REQUERIR COTIZACIÓN'}</span>
                  {status !== 'submitting' && <Send size={24} className="group-hover:translate-x-2 transition-transform" />}
                </button>
                <p className="text-[10px] text-[#767575] uppercase text-center font-mono leading-relaxed">
                   Al enviar, acepta que un asesor de <span className="text-[#acabaa]">Arpan Sur</span> lo contacte vía correo electrónico o WhatsApp.
                </p>
              </div>

            </form>
          ) : status === 'success' ? (
            <div className="flex flex-col items-center text-center py-12 px-6 bg-[#131313] border border-[#b5cad4]/10">
              <div className="w-24 h-24 bg-[#b5cad4]/10 rounded-full flex items-center justify-center mb-10 border border-[#b5cad4]/20">
                <CheckCircle size={56} className="text-[#b5cad4]" />
              </div>
              <h3 className="text-4xl font-black text-[#e7e5e5] uppercase tracking-tighter mb-6 leading-none">
                Consulta <span className="text-[#b5cad4]">Recibida</span>
              </h3>
              <div className="w-16 h-1 bg-[#b5cad4] mb-8" />
              <p className="text-xl text-[#acabaa] font-medium max-w-md leading-relaxed">
                Perfecto. Recibimos tu consulta. En breve te contactaremos con una cotización ajustada a tu zona y logística.
              </p>
              <button 
                onClick={closeQuoteModal}
                className="mt-12 bg-transparent border border-[#484848] text-[#e7e5e5] font-black uppercase text-sm px-12 py-5 hover:border-[#b5cad4] hover:text-[#b5cad4] transition-all"
              >
                Volver al catálogo
              </button>
            </div>
          ) : status === 'error' ? (
            <div className="flex flex-col items-center text-center py-12 px-6 bg-[#131313] border border-red-900/20">
              <div className="w-24 h-24 bg-red-900/10 rounded-full flex items-center justify-center mb-10 border border-red-900/20">
                <AlertCircle size={56} className="text-red-500" />
              </div>
              <h3 className="text-4xl font-black text-[#e7e5e5] uppercase tracking-tighter mb-6 leading-none">
                Error de <span className="text-red-500">Sistema</span>
              </h3>
              <div className="w-16 h-1 bg-red-900 mb-8" />
              <p className="text-xl text-[#acabaa] font-medium max-w-md leading-relaxed">
                Hubo un problema al procesar tu solicitud. Por favor, intentá nuevamente o contactanos directamente por WhatsApp.
              </p>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-12 bg-red-900 text-white font-black uppercase text-sm px-12 py-5 hover:bg-red-800 transition-all"
              >
                Reintentar Formulario
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center py-12 px-6 bg-[#131313] border border-[#3b3a3a]">
              <div className="w-24 h-24 bg-[#3b3a3a] flex items-center justify-center mb-10 border border-[#484848]">
                <MapPin size={56} className="text-[#acabaa]" />
              </div>
              <h3 className="text-4xl font-black text-[#e7e5e5] uppercase tracking-tighter mb-6 leading-[0.9]">
                Fuera de <br /> <span className="text-[#b5cad4]">Cobertura</span> Directa
              </h3>
              <div className="w-16 h-1 bg-[#767575] mb-8" />
              <p className="text-xl text-[#acabaa] font-medium max-w-sm leading-relaxed mb-10">
                Actualmente operamos directamente en <span className="text-[#e7e5e5]">Neuquén, Río Negro y La Pampa</span>. Para tu zona, podés acceder al catálogo completo de fábrica.
              </p>
              <a 
                href="https://arpan.com.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#191919] border border-[#484848] text-[#e7e5e5] font-black uppercase text-xl py-6 flex items-center justify-center gap-6 group hover:border-[#b5cad4] hover:text-[#b5cad4] transition-all mb-4"
              >
                <span>Ir al catálogo oficial</span>
                <ExternalLink size={24} className="group-hover:rotate-45 transition-transform" />
              </a>
              <button 
                onClick={closeQuoteModal}
                className="text-[10px] font-black uppercase text-[#767575] tracking-widest hover:text-[#acabaa] transition-colors"
              >
                Cerrar consulta
              </button>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-6 bg-[#0a0a0a] border-t border-[#252626] flex items-center justify-center gap-8">
           <div className="flex items-center gap-3">
             <MessageCircle size={14} className="text-[#b5cad4]" />
             <span className="text-[10px] uppercase font-mono text-[#767575] tracking-widest">Soporte Técnico 24/7</span>
           </div>
           <div className="w-1 h-1 bg-[#252626] rounded-full" />
           <div className="flex items-center gap-3">
             <CheckCircle size={14} className="text-[#b5cad4]" />
             <span className="text-[10px] uppercase font-mono text-[#767575] tracking-widest">Garantía Arpan Sur</span>
           </div>
        </div>

      </div>
    </div>
  );
}
