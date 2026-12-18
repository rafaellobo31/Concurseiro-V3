import { Link } from 'react-router-dom';
import { MolduraPublica } from '../components/marketing/Moldura';
import { useAuth } from '../hooks/useAuth';

/** Página exibida quando o endereço não existe. */
export default function NaoEncontradaPage() {
  const { user } = useAuth();
  return (
    <MolduraPublica>
      <section className="max-w-xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-sm font-semibold text-marca mb-3">Erro 404</p>
        <h1 className="text-4xl font-bold text-ink">Página não encontrada</h1>
        <p className="text-lg text-gray-600 mt-4">
          O endereço pode ter sido digitado errado ou a página mudou de lugar.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link
            to={user ? '/dashboard' : '/'}
            className="px-5 py-3 rounded-xl bg-marca text-white font-semibold hover:bg-marca-escuro"
          >
            {user ? 'Ir para o painel' : 'Voltar ao início'}
          </Link>
          <Link to="/planos" className="px-5 py-3 rounded-xl border border-gray-300 bg-white text-ink font-semibold hover:border-gray-400">
            Ver planos
          </Link>
        </div>
      </section>
    </MolduraPublica>
  );
}
