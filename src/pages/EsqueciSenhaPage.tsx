import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { TelaAuth, estiloCampo, estiloRotulo } from '../components/auth/TelaAuth';

export default function EsqueciSenhaPage() {
  const [email, setEmail] = useState('');
  const [estado, setEstado] = useState<'form' | 'enviando' | 'enviado'>('form');
  const [erro, setErro] = useState<string | null>(null);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro(null);
    setEstado('enviando');
    const { error } = await authService.requestPasswordReset(email);
    if (error) {
      setErro(error.message || 'Não foi possível enviar o link. Tente novamente.');
      setEstado('form');
      return;
    }
    setEstado('enviado');
  }

  return (
    <TelaAuth
      titulo="Acontece. Em um minuto você volta a estudar."
      lado={<p className="text-lg text-slate-300 max-w-md">Seu histórico e seu desempenho continuam salvos.</p>}
    >
      {estado === 'enviado' ? (
        <div aria-live="polite">
          <h1 className="text-[34px] font-bold text-ink">Confira seu e-mail</h1>
          <p className="mt-3 text-gray-600">
            Se houver uma conta com <b>{email}</b>, você vai receber um link para criar uma nova senha. Veja também a caixa de spam.
          </p>
          <Link to="/login" className="mt-6 flex items-center justify-center h-12 rounded-xl border border-gray-300 font-semibold text-ink hover:bg-gray-50">
            Voltar para entrar
          </Link>
        </div>
      ) : (
        <form onSubmit={enviar}>
          <h1 className="text-[34px] font-bold text-ink">Esqueci minha senha</h1>
          <p className="mt-2 text-gray-600">Informe seu e-mail e enviaremos um link para criar uma nova senha.</p>
          <label htmlFor="email" className={estiloRotulo}>E-mail</label>
          <input id="email" type="email" required autoComplete="email" placeholder="voce@email.com"
            value={email} onChange={(e) => setEmail(e.target.value)} className={estiloCampo} />
          {erro && <p role="alert" className="mt-4 p-4 rounded-xl bg-red-50 text-sm text-red-700">{erro}</p>}
          <button type="submit" disabled={estado === 'enviando'}
            className="mt-6 w-full h-[52px] rounded-xl bg-marca text-white font-semibold hover:bg-marca-escuro disabled:opacity-60">
            {estado === 'enviando' ? 'Enviando...' : 'Enviar link'}
          </button>
          <p className="mt-5 text-center"><Link to="/login" className="font-semibold text-marca">Voltar para entrar</Link></p>
        </form>
      )}
    </TelaAuth>
  );
}
