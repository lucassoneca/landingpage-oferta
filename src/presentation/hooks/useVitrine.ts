import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  contarPorCategoria,
  filtrarVitrine,
  FILTRO_INICIAL,
  type Catalogo,
  type FiltroVitrine,
} from '../../application/index.ts';
import { useDependencias } from '../contexto/Dependencias.tsx';

type EstadoCatalogo =
  | { readonly tipo: 'carregando' }
  | { readonly tipo: 'erro'; readonly mensagem: string }
  | { readonly tipo: 'pronto'; readonly catalogo: Catalogo };

export function useVitrine() {
  const { vitrine } = useDependencias();
  const [estado, setEstado] = useState<EstadoCatalogo>({ tipo: 'carregando' });
  const [filtro, setFiltro] = useState<FiltroVitrine>(FILTRO_INICIAL);

  useEffect(() => {
    let ativo = true;
    vitrine
      .carregarCatalogo()
      .then((catalogo) => {
        if (!ativo) return;
        setEstado({ tipo: 'pronto', catalogo });
        if (import.meta.env.DEV && catalogo.reprovados.length > 0) {
          console.warn('[Curadoria] Produtos fora da vitrine:', catalogo.reprovados);
        }
      })
      .catch((erro: unknown) => {
        if (!ativo) return;
        console.error(erro);
        setEstado({ tipo: 'erro', mensagem: erro instanceof Error ? erro.message : 'Erro desconhecido' });
      });
    return () => {
      ativo = false;
    };
  }, [vitrine]);

  const todos = estado.tipo === 'pronto' ? estado.catalogo.itens : [];
  const itens = useMemo(() => filtrarVitrine(todos, filtro), [todos, filtro]);
  const contagem = useMemo(() => contarPorCategoria(todos), [todos]);

  const alterarFiltro = useCallback((alteracao: Partial<FiltroVitrine>) => {
    setFiltro((atual) => ({ ...atual, ...alteracao }));
  }, []);
  const limparFiltros = useCallback(() => setFiltro(FILTRO_INICIAL), []);

  return { estado, filtro, itens, total: todos.length, contagem, alterarFiltro, limparFiltros };
}
