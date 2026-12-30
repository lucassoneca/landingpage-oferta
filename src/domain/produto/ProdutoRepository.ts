import type { Produto } from './Produto.ts';

/** Fonte dos produtos. A implementação fica na infraestrutura (JSON hoje, API amanhã). */
export interface ProdutoRepository {
  listarTodos(): Promise<readonly Produto[]>;
}
