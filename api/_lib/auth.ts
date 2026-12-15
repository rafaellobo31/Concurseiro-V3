import { createClient, SupabaseClient } from '@supabase/supabase-js';

/**
 * Autenticação e verificação de plano no servidor.
 *
 * Toda rota que consome a IA ou cria sessões no Stripe deve chamar
 * `requireUser` antes de fazer qualquer trabalho. O frontend envia o
 * access token do Supabase no header `Authorization: Bearer <token>`.
 */

export type ServerPlan = 'free' | 'pro';

export interface AuthenticatedUser {
  id: string;
  email: string | null;
  plan: ServerPlan;
}

/** Limite de questões por simulado no plano Free (espelha planService no frontend). */
export const FREE_MAX_QUESTIONS = 4;
/** Limite de segurança por simulado no plano Pro. */
export const PRO_MAX_QUESTIONS = 100;

let adminClient: SupabaseClient | null = null;

function getAdminClient(): SupabaseClient | null {
  if (adminClient) return adminClient;
  const url = (process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '').trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!url || !serviceKey) {
    console.error('[Auth] VITE_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY ausentes no servidor.');
    return null;
  }
  adminClient = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return adminClient;
}

function extractToken(req: any): string | null {
  const header: string | undefined = req.headers?.authorization || req.headers?.Authorization;
  if (!header || typeof header !== 'string') return null;
  const [scheme, token] = header.split(' ');
  if (scheme?.toLowerCase() !== 'bearer' || !token) return null;
  return token.trim();
}

function deny(res: any, status: number, code: string, message: string) {
  res.status(status).json({ success: false, error: true, code, message });
  return null;
}

/**
 * Valida o token do usuário e carrega o plano a partir da tabela `profiles`.
 * Em caso de falha, já responde (401/403/500) e retorna `null`.
 */
export async function requireUser(
  req: any,
  res: any,
  options: { requirePro?: boolean } = {}
): Promise<AuthenticatedUser | null> {
  const token = extractToken(req);
  if (!token) {
    return deny(res, 401, 'UNAUTHENTICATED', 'Faça login para continuar.');
  }

  const admin = getAdminClient();
  if (!admin) {
    return deny(res, 500, 'SERVER_MISCONFIGURED', 'Servidor sem configuração de autenticação.');
  }

  const { data: userData, error: userError } = await admin.auth.getUser(token);
  if (userError || !userData?.user) {
    return deny(res, 401, 'INVALID_SESSION', 'Sua sessão expirou. Faça login novamente.');
  }

  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .select('plan')
    .eq('id', userData.user.id)
    .maybeSingle();

  if (profileError) {
    console.error('[Auth] Erro ao carregar profile:', profileError.message);
  }

  const plan: ServerPlan = profile?.plan === 'pro' ? 'pro' : 'free';

  if (options.requirePro && plan !== 'pro') {
    return deny(res, 403, 'PRO_REQUIRED', 'Este recurso é exclusivo do plano Pro.');
  }

  return { id: userData.user.id, email: userData.user.email ?? null, plan };
}

/** Garante que a quantidade de questões respeite o limite do plano. */
export function enforceQuestionLimit(
  res: any,
  user: AuthenticatedUser,
  quantidade: unknown
): number | null {
  const n = Number(quantidade);
  if (!Number.isFinite(n) || n < 1) {
    deny(res, 400, 'INVALID_QUANTITY', 'Quantidade de questões inválida.');
    return null;
  }
  const max = user.plan === 'pro' ? PRO_MAX_QUESTIONS : FREE_MAX_QUESTIONS;
  if (n > max) {
    deny(
      res,
      403,
      user.plan === 'pro' ? 'QUANTITY_LIMIT' : 'PRO_REQUIRED',
      user.plan === 'pro'
        ? `O limite é de ${max} questões por simulado.`
        : `O plano Free permite até ${max} questões. Assine o Pro para mais.`
    );
    return null;
  }
  return Math.floor(n);
}
