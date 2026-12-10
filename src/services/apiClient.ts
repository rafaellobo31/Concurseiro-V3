import { supabase } from './supabaseClient';

/**
 * Cabeçalhos para chamadas à nossa API (/api/*).
 * Inclui o access token do Supabase para o servidor validar o usuário e o plano.
 */
export async function authHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (!supabase) return headers;

  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}
