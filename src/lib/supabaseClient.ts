import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * createBrowserClient de @supabase/ssr guarda la sesión en COOKIES
 * en vez de localStorage, permitiendo que el proxy.ts del servidor
 * pueda leerla y validar la autenticación.
 */
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);
