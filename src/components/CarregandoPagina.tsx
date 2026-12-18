/** Indicador exibido enquanto o código de uma página é baixado. */
export function CarregandoPagina() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" role="status" aria-label="Carregando">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
    </div>
  );
}
