import { Request, Response } from 'express';
import { stripe, APP_URL, supabaseAdmin } from './_shared.js';
import { requireUser } from '../_lib/auth.js';

export default async function createCustomerPortalSession(req: Request, res: Response) {
  console.log('[Stripe Portal] Início da criação da portal session');
  console.log('[Stripe Portal] Método:', req.method);
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const authUser = await requireUser(req, res);
    if (!authUser) return;

    // O usuário vem do token validado, nunca do corpo da requisição.
    const userId = authUser.id;

    if (!userId) {
      console.warn('[Stripe Portal] userId ausente');
      return res.status(400).json({ error: 'Missing userId' });
    }

    // Find customerId from profiles using admin client
    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('stripe_customer_id')
      .eq('id', userId)
      .single();

    if (!profile?.stripe_customer_id) {
      console.warn('[Stripe Portal] stripe_customer_id não encontrado para o usuário:', userId);
      return res.status(400).json({ error: 'No Stripe customer found for this user' });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: profile.stripe_customer_id,
      return_url: `${APP_URL}/profile`,
    });

    console.log('[Stripe Portal] Sucesso na criação da portal session:', session.id);
    res.json({ url: session.url });
  } catch (error: any) {
    console.error('[Stripe Portal] Erro ao criar portal session:', error);
    res.status(500).json({ error: error.message });
  }
}
