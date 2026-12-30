import type { Produto } from '../../domain/produto/Produto.ts';
import type { ProdutoRepository } from '../../domain/produto/ProdutoRepository.ts';
import type { GeradorLinkAfiliado } from '../afiliado/linkAfiliado.ts';
import { mapearCatalogo } from './mapearProduto.ts';
import dadosCatalogo from './produtos.json';

/**
 * Lê o catálogo do arquivo produtos.json (empacotado no build).
 * Para buscar de uma API (ex.: o painel do botTelegram), crie outro repositório
 * com a mesma interface e troque em main.tsx.
 */
export function criarProdutoRepositoryLocal(
  gerarLink: GeradorLinkAfiliado,
  dados: unknown = dadosCatalogo,
): ProdutoRepository {
  let cache: readonly Produto[] | null = null;

  return {
    async listarTodos() {
      cache ??= mapearCatalogo(dados, gerarLink);
      return cache;
    },
  };
}
