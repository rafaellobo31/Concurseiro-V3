import { useState } from 'react';
import type { ReactNode } from 'react';
import { Logo } from '../Logo';
import { cn } from '../../utils/cn';

/** Layout das telas de conta: painel escuro com a proposta de valor + formulário. */
export function TelaAuth({ titulo, lado, children }: { titulo: string; lado: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <section className="order-2 lg:order-1 lg:flex-1 bg-ink text-white px-6 sm:px-14 py-12 flex flex-col justify-between gap-12">
        <div className="hidden lg:block"><Logo claro /></div>
        <div>
          <p className="font-display text-3xl sm:text-[40px] font-bold leading-tight max-w-md mb-5">{titulo}</p>
          {lado}
        </div>
        <p className="text-sm text-slate-400">Simulados no estilo de Cebraspe, FGV, FCC, Vunesp, Cesgranrio e mais.</p>
      </section>
      <main className="order-1 lg:order-2 lg:flex-1 flex items-center justify-center px-6 py-10 lg:py-12">
        <div className="w-full max-w-[420px]">
          {/* No celular o formulário vem primeiro; o logo fica acima dele. */}
          <div className="lg:hidden mb-8"><Logo /></div>
          {children}
        </div>
      </main>
    </div>
  );
}

export const estiloCampo =
  'block w-full h-12 px-4 rounded-xl border border-gray-300 bg-white text-base text-ink placeholder-gray-400 focus:outline-none focus:border-marca focus:ring-2 focus:ring-marca/20';
export const estiloRotulo = 'block mt-5 mb-1.5 text-sm font-semibold text-ink';

/** Campo de senha com botão Mostrar/Ocultar e, para senhas novas, medidor de força. */
export function CampoSenha({
  id, valor, onChange, nova = false, rotulo = 'Senha',
}: { id: string; valor: string; onChange: (v: string) => void; nova?: boolean; rotulo?: string }) {
  const [ver, setVer] = useState(false);
  const n = valor.length;
  const nivel = n === 0 ? 0 : n < 8 ? 1 : n < 12 ? 2 : 3;
  const cores = ['bg-gray-200', 'bg-red-600', 'bg-amber-500', 'bg-emerald-600'];
  const dicas = ['Use pelo menos 8 caracteres.', `Faltam ${8 - n} caracteres.`, 'Senha válida. Mais longa é mais segura.', 'Senha forte.'];
  const corDica = ['text-gray-500', 'text-red-700', 'text-amber-700', 'text-emerald-700'];

  return (
    <>
      <label htmlFor={id} className={estiloRotulo}>{rotulo}</label>
      <div className="relative">
        <input
          id={id}
          type={ver ? 'text' : 'password'}
          required
          minLength={nova ? 8 : undefined}
          autoComplete={nova ? 'new-password' : 'current-password'}
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={nova ? `${id}-dica` : undefined}
          className={cn(estiloCampo, 'pr-24')}
        />
        <button
          type="button"
          onClick={() => setVer(!ver)}
          aria-label={ver ? 'Ocultar senha' : 'Mostrar senha'}
          className="absolute right-1 top-1 h-10 px-4 rounded-lg text-sm font-semibold text-marca hover:bg-marca-claro"
        >
          {ver ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>
      {nova && (
        <>
          <div className="flex gap-1 mt-2" aria-hidden="true">
            {[1, 2, 3].map((i) => <div key={i} className={cn('flex-1 h-1 rounded-full', nivel >= i ? cores[nivel] : 'bg-gray-200')} />)}
          </div>
          <p id={`${id}-dica`} className={cn('mt-1.5 text-[13px]', corDica[nivel])}>{dicas[nivel]}</p>
        </>
      )}
    </>
  );
}
