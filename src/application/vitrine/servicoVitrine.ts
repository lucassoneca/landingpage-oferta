import { avaliarProduto, pontuacaoSoneca } from '../../domain/produto/curadoria.ts';
import { calcularDesconto } from '../../domain/produto/preco.ts';
import type { ProdutoRepository } from '../../domain/produto/ProdutoRepository.ts';
import { ordenarVitrine } from './filtrarVitrine.ts';
import type { Catalogo, ItemVitrine, ProdutoReprovado } from './tipos.ts';

export interface ServicoVitrine {
  carregarCatalogo(): Promise<Catalogo>;
}

/** Caso de uso principal: busca os produtos e deixa passar só o que a curadoria aprova. */
export function criarServicoVitrine(repositorio: ProdutoRepository): ServicoVitrine {
  return {
    async carregarCatalogo() {
      const produtos = await repositorio.listarTodos();
      const itens: ItemVitrine[] = [];
      const reprovados: ProdutoReprovado[] = [];

      for (const produto of produtos) {
        const resultado = avaliarProduto(produto);
        if (resultado.aprovado) {
          itens.push({ produto, desconto: calcularDesconto(produto), pontuacao: pontuacaoSoneca(produto) });
        } else {
          reprovados.push({ produto, motivos: resultado.reprovacoes });
        }
      }

      return {
        itens: ordenarVitrine(itens, 'recomendados'),
        reprovados,
        temExemplos: itens.some(({ produto }) => produto.exemplo),
      };
    },
  };
}
