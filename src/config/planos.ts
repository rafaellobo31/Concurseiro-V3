// Textos dos planos usados na página inicial e em /planos.
// Os limites seguem o planService (Free: até 4 questões por simulado; Pro: até 100).

/** Ajuste para o mesmo valor do preço configurado no Stripe (STRIPE_PRICE_ID_PRO). */
export const PRECO_PRO = 'R$ 29,90';

export const RECURSOS_FREE = [
  'Simulados de até 4 questões',
  'Questões no estilo da sua banca',
  'Histórico dos seus simulados',
  'Resumo do desempenho',
];

export const RECURSOS_PRO = [
  'Simulados de até 100 questões',
  'Correção completa, comentada pela IA',
  'Simulado a partir do edital (PDF)',
  'Dashboard com análise por matéria',
  'Plano de estudos completo',
];

export type LinhaComparacao = { recurso: string; free: string | boolean; pro: string | boolean };

export const COMPARACAO: LinhaComparacao[] = [
  { recurso: 'Questões por simulado', free: 'até 4', pro: 'até 100' },
  { recurso: 'Questões no estilo da banca', free: true, pro: true },
  { recurso: 'Histórico de simulados', free: true, pro: true },
  { recurso: 'Correção comentada de cada questão', free: false, pro: true },
  { recurso: 'Simulado a partir do edital (PDF)', free: false, pro: true },
  { recurso: 'Dashboard com análise por matéria', free: false, pro: true },
  { recurso: 'Plano de estudos completo', free: false, pro: true },
];
