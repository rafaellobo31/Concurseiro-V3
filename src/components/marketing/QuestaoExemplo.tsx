import { useState } from 'react';
import { cn } from '../../utils/cn';

// Questão de demonstração da página inicial; resolvida no próprio navegador.
const ALTERNATIVAS = [
  { letra: 'A', texto: 'Refiro-me à pessoas que chegaram cedo.' },
  { letra: 'B', texto: 'O servidor compareceu à reunião às 14h.' },
  { letra: 'C', texto: 'Começou à trabalhar na segunda-feira.' },
  { letra: 'D', texto: 'Entregou o documento à ela.' },
  { letra: 'E', texto: 'Fizemos uma viagem à cavalo.' },
];
const GABARITO = 'B';

export function QuestaoExemplo() {
  const [marcada, setMarcada] = useState<string | null>(null);
  const acertou = marcada === GABARITO;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-[0_24px_48px_-24px_rgba(14,26,43,0.25)]">
      <div className="flex flex-wrap gap-1.5 mb-4 text-xs font-semibold">
        <span className="px-2.5 py-1 rounded-md bg-ia-claro text-ia">Criada por IA</span>
        <span className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-600">Estilo FCC</span>
        <span className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-600">Língua Portuguesa · Crase</span>
      </div>
      <p className="font-semibold text-ink mb-4">Está correto o emprego do sinal indicativo de crase em:</p>
      <div className="space-y-2">
        {ALTERNATIVAS.map((a) => {
          const certa = marcada && a.letra === GABARITO;
          const errada = marcada === a.letra && !certa;
          return (
            <button
              key={a.letra}
              type="button"
              onClick={() => setMarcada(marcada === a.letra ? null : a.letra)}
              className={cn(
                'w-full min-h-11 flex gap-3 items-start text-left px-4 py-2.5 rounded-xl border text-[15px] transition-colors',
                certa ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                  : errada ? 'border-red-600 bg-red-50 text-red-900'
                  : marcada ? 'border-gray-200 text-gray-400'
                  : 'border-gray-200 text-gray-800 hover:border-marca hover:bg-marca-claro',
              )}
            >
              <b>{a.letra})</b><span>{a.texto}</span>
            </button>
          );
        })}
      </div>
      {marcada ? (
        <p className="mt-4 p-4 rounded-xl bg-gray-50 text-sm text-gray-700" aria-live="polite">
          <b className={acertou ? 'text-emerald-700' : 'text-red-700'}>{acertou ? 'Você acertou! ' : 'Resposta correta: B. '}</b>
          “Comparecer a” + “a reunião” e a hora exata pedem crase. Não há crase antes de verbo, pronome pessoal ou palavra masculina.
        </p>
      ) : (
        <p className="mt-4 text-sm text-gray-500">Clique em uma alternativa para ver o gabarito comentado.</p>
      )}
    </div>
  );
}
