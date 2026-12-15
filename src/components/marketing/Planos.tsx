import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Minus } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { authHeaders } from '../../services/apiClient';
import { usePlan } from '../../hooks/usePlan';
import { COMPARACAO, PRECO_PRO, RECURSOS_FREE, RECURSOS_PRO } from '../../config/planos';

/** Abre o checkout do Stripe para o usuário logado (mesma rota usada no Perfil, com o token de login). */
export function useAssinarPro() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function assinar() {
    if (!user) {
      navigate('/register', { state: { from: '/planos' } });
      return;
    }
    setErro(null);
    setCarregando(true);
    try {
      const res = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: await authHeaders(),
        body: JSON.stringify({ userId: user.id, email: user.email }),
      });
      const data = await res.json();
      if (!data.url) throw new Error(data.error);
      window.location.href = data.url;
    } catch {
      setErro('Não foi possível abrir o pagamento. Tente novamente em instantes.');
      setCarregando(false);
    }
  }
  return { assinar, carregando, erro };
}

export function CartoesPlanos() {
  const { user } = useAuth();
  const { isPro, isFree } = usePlan();
  const { assinar, carregando, erro } = useAssinarPro();

  return (
    <div className="flex flex-wrap gap-6 justify-center max-w-4xl mx-auto">
      <div className="flex-1 basis-80 bg-white border border-gray-200 rounded-2xl p-8 flex flex-col">
        <h3 className="text-2xl font-bold text-ink">Free</h3>
        <p className="mt-2 mb-5 text-gray-500">Para conhecer a plataforma</p>
        <p className="font-display text-5xl font-bold text-ink mb-6">R$ 0</p>
        <ul className="space-y-3 mb-8 grow">
          {RECURSOS_FREE.map((r) => (
            <li key={r} className="flex gap-3 text-gray-700"><Check className="w-5 h-5 text-emerald-600 shrink-0" />{r}</li>
          ))}
        </ul>
        {user && isFree ? (
          <span className="text-center py-3 rounded-xl border border-gray-300 font-bold text-gray-500">Seu plano atual</span>
        ) : !user ? (
          <Link to="/register" className="text-center py-3 rounded-xl border border-gray-300 font-bold text-ink hover:bg-gray-50">Criar conta grátis</Link>
        ) : null}
      </div>

      <div className="flex-1 basis-80 bg-ink text-white rounded-2xl p-8 flex flex-col">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-2xl font-bold">Pro</h3>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-destaque text-ink">Mais completo</span>
        </div>
        <p className="mt-2 mb-5 text-slate-300">Para quem tem prova marcada</p>
        <p className="font-display text-5xl font-bold mb-6">
          {PRECO_PRO}<span className="text-lg font-medium text-slate-300">/mês</span>
        </p>
        <ul className="space-y-3 mb-8 grow">
          {RECURSOS_PRO.map((r) => (
            <li key={r} className="flex gap-3 text-slate-100"><Check className="w-5 h-5 text-destaque shrink-0" />{r}</li>
          ))}
        </ul>
        {isPro ? (
          <Link to="/profile" className="text-center py-3 rounded-xl bg-destaque text-ink font-bold">Gerenciar assinatura</Link>
        ) : (
          <button onClick={assinar} disabled={carregando} className="py-3 rounded-xl bg-destaque text-ink font-bold hover:brightness-95 disabled:opacity-60">
            {carregando ? 'Abrindo pagamento...' : 'Assinar o Pro'}
          </button>
        )}
        {erro && <p role="alert" className="mt-3 text-sm text-red-300">{erro}</p>}
        <p className="mt-3 text-center text-sm text-slate-400">Pagamento seguro via Stripe · cancele quando quiser</p>
      </div>
    </div>
  );
}

function Celula({ valor }: { valor: string | boolean }) {
  if (valor === true) return <span className="inline-flex items-center gap-1 font-bold text-emerald-700"><Check className="w-4 h-4" />Sim</span>;
  if (valor === false) return <span className="inline-flex items-center gap-1 text-gray-400"><Minus className="w-4 h-4" />Não</span>;
  return <span className="font-bold text-ink">{valor}</span>;
}

export function TabelaComparacao() {
  return (
    <div className="overflow-x-auto bg-white border border-gray-200 rounded-2xl">
      <table className="w-full min-w-[560px] text-left">
        <thead className="bg-gray-50 text-sm text-gray-500">
          <tr>
            <th scope="col" className="px-6 py-4 font-semibold w-1/2">Recurso</th>
            <th scope="col" className="px-6 py-4 font-semibold text-center">Free</th>
            <th scope="col" className="px-6 py-4 font-semibold text-center text-marca">Pro</th>
          </tr>
        </thead>
        <tbody>
          {COMPARACAO.map((l) => (
            <tr key={l.recurso} className="border-t border-gray-100">
              <th scope="row" className="px-6 py-4 font-medium text-gray-800">{l.recurso}</th>
              <td className="px-6 py-4 text-center"><Celula valor={l.free} /></td>
              <td className="px-6 py-4 text-center"><Celula valor={l.pro} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Faq({ itens }: { itens: { p: string; r: string }[] }) {
  return (
    <div className="space-y-3">
      {itens.map((f) => (
        <details key={f.p} className="group bg-white border border-gray-200 rounded-xl px-6 py-5">
          <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-ink">
            {f.p}<span className="text-marca text-xl leading-none group-open:rotate-45 transition-transform" aria-hidden>+</span>
          </summary>
          <p className="mt-3 text-gray-600">{f.r}</p>
        </details>
      ))}
    </div>
  );
}
