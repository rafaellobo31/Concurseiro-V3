import { Request, Response } from 'express';
import { stripe, APP_URL, stripePriceIdPro } from './_shared.js';
import { requireUser } from '../_lib/auth.js';

export default async function createCheckoutSession(req: Request, res: Response) {
  console.log('[Stripe] Início da criação da checkout session');
  console.log('[Stripe] Método:', req.method);
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const authUser = await requireUser(req, res);
    if (!authUser) return;

    // O usuário e o e-mail vêm do token validado, nunca do corpo da requisição.
    const userId = authUser.id;
    const email = authUser.email;
    console.log('[Stripe] userId:', userId);

    if (!userId || !email) {
      console.warn('[Stripe] Falha ao criar checkout session: userId ou email ausentes');
      return res.status(400).json({ error: 'Missing userId or email' });
    }

    // Sem payment_method_types: o Checkout oferece as formas de pagamento ativadas no
    // painel do Stripe (Configurações > Formas de pagamento), como cartão, boleto e Pix.
    const session = await stripe.checkout.sessions.create({
      locale: 'pt-BR',
      line_items: [
        {
          price: stripePriceIdPro,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${APP_URL}/profile?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${APP_URL}/planos?checkout=cancel`,
      customer_email: email,
      metadata: {
        supabase_user_id: userId,
        plan: 'pro',
      },
    });

    console.log('[Stripe] Sucesso na criação da checkout session:', session.id);
    res.json({ url: session.url });
  } catch (error: any) {
    console.error('[Stripe] Erro detalhado ao criar checkout session:', error);
    res.status(500).json({ error: error.message });
  }
}
