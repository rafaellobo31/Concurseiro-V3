import { Component } from 'react';
import type { ReactNode } from 'react';

/** Evita a tela em branco quando uma página não pode ser baixada ou falha ao abrir. */
export class ErroAoCarregar extends Component<{ children: ReactNode }, { falhou: boolean }> {
  // O projeto não usa @types/react, então o tipo de props é declarado aqui.
  declare props: { children: ReactNode };
  state = { falhou: false };

  static getDerivedStateFromError() {
    return { falhou: true };
  }

  render() {
    if (!this.state.falhou) return this.props.children;
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 text-center" role="alert">
        <div className="max-w-md">
          <h1 className="text-3xl font-bold text-ink">Não foi possível abrir a página</h1>
          <p className="text-gray-600 mt-3">Verifique sua conexão com a internet e tente de novo.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 px-5 py-3 rounded-xl bg-marca text-white font-semibold hover:bg-marca-escuro"
          >
            Recarregar
          </button>
        </div>
      </div>
    );
  }
}
