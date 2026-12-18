// Em produção, as mensagens de diagnóstico não aparecem no console do visitante.
// Avisos e erros (console.warn / console.error) continuam visíveis.
// Este arquivo precisa ser o primeiro import de main.tsx, para rodar antes dos outros módulos.
if (import.meta.env.PROD) {
  const silencioso = () => {};
  console.log = silencioso;
  console.info = silencioso;
  console.debug = silencioso;
}

export {};
