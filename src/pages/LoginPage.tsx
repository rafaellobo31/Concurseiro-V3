import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AlertCircle, Check } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { CONCURSOS_CATEGORIAS_MOCK } from '../mocks/concursosMock';
import { CampoSenha, TelaAuth, estiloCampo, estiloRotulo } from '../components/auth/TelaAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [concurso, setConcurso] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, signUp, user } = useAuth();

  const isRegister = location.pathname === '/register';
  // Volta para a página que pediu o login (rota protegida ou /planos), senão vai ao painel.
  const redirectTo = (location.state as { from?: string } | null)?.from || '/dashboard';

  useEffect(() => {
    if (user) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, navigate, redirectTo]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      if (isRegister) {
        const { error: signUpError } = await signUp(email, password, name, concurso || undefined);
        if (signUpError) throw signUpError;
        if (concurso) localStorage.setItem('concurso_preferido', concurso);
      } else {
        const { error: signInError } = await signIn(email, password);
        if (signInError) throw signInError;
      }
      navigate(redirectTo, { replace: true });
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro ao processar sua solicitação.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const lado = isRegister ? (
    <ul className="space-y-3 text-lg text-slate-200">
      {['Simulados no estilo da sua banca', 'Correção feita pela IA ao final', 'Sem cartão de crédito'].map((t) => (
        <li key={t} className="flex gap-3"><Check className="w-6 h-6 text-destaque shrink-0" />{t}</li>
      ))}
    </ul>
  ) : (
    <p className="text-lg text-slate-300 max-w-md">Seu histórico de simulados, seu desempenho por matéria e seu plano de estudos ficam salvos na sua conta.</p>
  );

  return (
    <TelaAuth
      titulo={isRegister ? 'Comece a resolver questões em menos de um minuto.' : 'Bem-vindo de volta. Seu estudo continua de onde você parou.'}
      lado={lado}
    >
      <h1 className="text-[34px] font-bold text-ink">{isRegister ? 'Criar conta grátis' : 'Entrar'}</h1>
      <p className="mt-2 text-gray-600">
        {isRegister ? (
          <>Já tem conta? <Link to="/login" state={location.state} className="font-semibold text-marca">Entrar</Link></>
        ) : (
          <>Não tem conta? <Link to="/register" state={location.state} className="font-semibold text-marca">Crie grátis</Link></>
        )}
      </p>

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <>
            <label htmlFor="name" className={estiloRotulo}>Nome</label>
            <input id="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={estiloCampo} />
          </>
        )}

        <label htmlFor="email" className={estiloRotulo}>E-mail</label>
        <input id="email" type="email" required autoComplete="email" placeholder="voce@email.com"
          value={email} onChange={(e) => setEmail(e.target.value)} className={estiloCampo} />

        <CampoSenha id="password" valor={password} onChange={setPassword} nova={isRegister} />

        {isRegister ? (
          <>
            <label htmlFor="concurso" className={estiloRotulo}>Qual concurso você vai prestar?</label>
            <select id="concurso" value={concurso} onChange={(e) => setConcurso(e.target.value)} className={estiloCampo}>
              <option value="">Ainda não decidi</option>
              {CONCURSOS_CATEGORIAS_MOCK.map((cat) => (
                <optgroup key={cat.id} label={cat.nome}>
                  {cat.concursos.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
                </optgroup>
              ))}
            </select>
            <p className="mt-1.5 text-[13px] text-gray-500">Usamos isso para já abrir os simulados do seu concurso.</p>
          </>
        ) : (
          <p className="mt-2 text-right">
            <Link to="/esqueci-senha" className="text-sm font-semibold text-marca">Esqueci minha senha</Link>
          </p>
        )}

        {error && (
          <div role="alert" className="mt-5 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 w-full h-[52px] rounded-xl bg-marca text-white font-semibold text-base hover:bg-marca-escuro disabled:opacity-60"
        >
          {isSubmitting ? (isRegister ? 'Criando conta...' : 'Entrando...') : isRegister ? 'Criar conta e começar' : 'Entrar'}
        </button>
      </form>
    </TelaAuth>
  );
}
