import { lazy } from 'react';
import type { ComponentType } from 'react';

const CHAVE = 'recarga_nova_versao';

/**
 * Carrega a página só quando ela é aberta.
 *
 * Depois de um deploy, quem está com o site aberto ainda aponta para arquivos da
 * versão anterior, que não existem mais. Nesse caso recarregamos a página uma vez
 * para buscar a versão nova. Se falhar de novo em seguida, o erro segue adiante.
 */
export function lazyPagina(importar: () => Promise<{ default: ComponentType }>) {
  return lazy(async () => {
    try {
      return await importar();
    } catch (erro) {
      const ultima = Number(sessionStorage.getItem(CHAVE) || 0);
      if (Date.now() - ultima < 30_000) throw erro;
      sessionStorage.setItem(CHAVE, String(Date.now()));
      window.location.reload();
      // Mantém o indicador de carregamento até a página recarregar.
      return new Promise<never>(() => {});
    }
  });
}
