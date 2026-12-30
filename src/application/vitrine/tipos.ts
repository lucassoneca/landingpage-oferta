import type { CategoriaId, Produto } from '../../domain/produto/Produto.ts';

export interface ItemVitrine {
  readonly produto: Produto;
  readonly desconto: number;
  readonly pontuacao: number;
}

export interface ProdutoReprovado {
  readonly produto: Produto;
  readonly motivos: readonly string[];
}

export interface Catalogo {
  /** Só os aprovados na curadoria, já em ordem de recomendação. */
  readonly itens: readonly ItemVitrine[];
  readonly reprovados: readonly ProdutoReprovado[];
  readonly temExemplos: boolean;
}

export type OrdemVitrine = 'recomendados' | 'maior-desconto' | 'menor-preco';

export interface FiltroVitrine {
  readonly categoria: CategoriaId | 'todas';
  readonly busca: string;
  readonly ordem: OrdemVitrine;
}

export const FILTRO_INICIAL: FiltroVitrine = { categoria: 'todas', busca: '', ordem: 'recomendados' };

export const ORDENS: readonly { readonly id: OrdemVitrine; readonly nome: string }[] = [
  { id: 'recomendados', nome: 'Mais recomendados' },
  { id: 'maior-desconto', nome: 'Maior desconto' },
  { id: 'menor-preco', nome: 'Menor preço' },
];
