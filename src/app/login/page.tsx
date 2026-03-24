'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Lock, Mail, ShieldCheck, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });

      if (signInError) throw signInError;

      if (data.session) {
        // Exito - Redirigir usando router nativo
        router.push('/admin/leads');
        router.refresh(); // Asegurar que el middleware detecte la nueva sesion
      }
    } catch (err: any) {
       console.error('Login error:', err);
       setError(err.message === 'Invalid login credentials' 
         ? 'Credenciales no válidas. Verificá tu email y contraseña.' 
         : 'Error de conexión con el servidor.');
    } finally {
       setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_#111_0%,_#000_100%)]">
      <div className="relative w-full max-w-lg bg-[#0e0e0e] border border-[#252626] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500">
        <div className="h-1 bg-gradient-to-r from-[#b5cad4] via-[#374952] to-[#b5cad4]"></div>
        <div className="p-12 md:p-16">
          <div className="flex flex-col items-center mb-16">
             <div className="w-16 h-16 bg-[#131313] border border-[#252626] flex items-center justify-center mb-6 rotate-45 group">
                <Lock size={28} className="text-[#b5cad4] -rotate-45" />
             </div>
             <p className="text-[#b5cad4] uppercase tracking-[0.4em] text-[10px] font-black mb-3 text-center">System Access Gate</p>
             <h1 className="text-4xl font-black text-[#e7e5e5] uppercase tracking-tighter text-center">
               Arpan <span className="text-[#b5cad4]">Sur</span> Admin
             </h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
               <label className="text-[10px] font-black uppercase text-[#acabaa] tracking-widest flex items-center gap-2">
                 <Mail size={12} /> Email de Administrador
               </label>
               <input 
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@gmail.com"
                className="w-full bg-[#131313] border border-[#232323] p-5 text-[#e7e5e5] placeholder:text-[#363737] focus:outline-none focus:border-[#b5cad4] transition-all font-mono text-sm"
               />
            </div>

            <div className="space-y-3">
               <label className="text-[10px] font-black uppercase text-[#acabaa] tracking-widest flex items-center gap-2">
                 <Lock size={12} /> Contraseña de Seguridad
               </label>
               <input 
                required
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#131313] border border-[#232323] p-5 text-[#e7e5e5] placeholder:text-[#363737] focus:outline-none focus:border-[#b5cad4] transition-all font-mono text-sm"
               />
            </div>

            {error && (
              <div className="bg-red-900/10 border-l-4 border-red-500 p-4 flex items-center gap-4 text-red-500 text-xs font-bold animate-in slide-in-from-left duration-300 uppercase tracking-wider leading-relaxed">
                <AlertCircle size={16} className="shrink-0" /> {error}
              </div>
            )}

            <button 
              disabled={loading}
              className="w-full bg-[#b5cad4] text-[#30434b] font-black uppercase text-lg py-6 flex items-center justify-center gap-4 hover:bg-[#e7e5e5] transition-all disabled:opacity-50"
            >
              <span>{loading ? 'AUTENTICANDO...' : 'INICIAR SESION'}</span>
              {!loading && <ShieldCheck size={20} />}
            </button>
          </form>
          <div className="mt-16 pt-8 border-t border-[#1f2020] text-center">
             <p className="text-[9px] font-mono text-[#484848] uppercase tracking-[0.2em] leading-relaxed">
               Acceso restringido únicamente a personal autorizado de <br /> Arpan Sur - División Industrial 2026.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
