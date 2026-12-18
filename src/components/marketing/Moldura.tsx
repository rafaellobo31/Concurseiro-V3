import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Logo } from '../Logo';
import { useAuth } from '../../hooks/useAuth';

/** Cabeçalho e rodapé das páginas públicas (início e planos). */
export function MolduraPublica({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white/90 backdrop-blur border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-3 sm:gap-6">
          <Logo />
          <nav className="flex items-center gap-1 sm:gap-6" aria-label="Principal">
            <a href="/#como-funciona" className="hidden md:inline text-[15px] font-medium text-gray-600 hover:text-ink">Como funciona</a>
            <Link to="/planos" className="hidden sm:inline text-[15px] font-medium text-gray-600 hover:text-ink">Planos</Link>
            <a href="/#duvidas" className="hidden md:inline text-[15px] font-medium text-gray-600 hover:text-ink">Dúvidas</a>
            {user ? (
              <Link to="/dashboard" className="whitespace-nowrap px-3 sm:px-4 py-2.5 rounded-lg bg-marca text-white text-[15px] font-semibold hover:bg-marca-escuro">Ir para o painel</Link>
            ) : (
              <>
                <Link to="/login" className="whitespace-nowrap px-2 sm:px-3 py-2 text-[15px] font-semibold text-ink">Entrar</Link>
                <Link to="/register" className="whitespace-nowrap px-3 sm:px-4 py-2.5 rounded-lg bg-marca text-white text-[15px] font-semibold hover:bg-marca-escuro">
                  Criar conta<span className="hidden sm:inline"> grátis</span>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="grow">{children}</main>
      <footer className="bg-ink text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-wrap justify-between gap-6 text-sm">
          <div className="space-y-3 max-w-md">
            <Logo claro />
            <p>Questões criadas por IA podem conter erros. Confira sempre a legislação vigente e o edital oficial.</p>
            <p>© {new Date().getFullYear()} Concurseiro.</p>
          </div>
          <nav className="flex gap-6" aria-label="Rodapé">
            <Link to="/planos" className="hover:text-white">Planos</Link>
            <a href="/#duvidas" className="hover:text-white">Dúvidas</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
