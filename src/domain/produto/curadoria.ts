import type { Produto, ReputacaoVendedor } from './Produto.ts';
import { calcularDesconto } from './preco.ts';

/** O que separa "bom produto" de "qualquer coisa de tecnologia". */
export const CRITERIOS_CURADORIA = {
  avaliacaoMinima: 4.5,
  avaliacoesMinimas: 100,
  precoMaximo: 500,
  reputacoesAceitas: ['loja-oficial', 'mercado-lider', 'reputacao-verde'] as readonly ReputacaoVendedor[],
  motivoMinimoCaracteres: 30,
} as const;

export type CriteriosCuradoria = typeof CRITERIOS_CURADORIA;

export interface ResultadoCuradoria {
  readonly aprovado: boolean;
  readonly reprovacoes: readonly string[];
}

export function avaliarProduto(
  produto: Produto,
  criterios: CriteriosCuradoria = CRITERIOS_CURADORIA,
): ResultadoCuradoria {
  const reprovacoes: string[] = [];

  if (produto.avaliacao < criterios.avaliacaoMinima) {
    reprovacoes.push(`Nota ${produto.avaliacao} abaixo da mínima (${criterios.avaliacaoMinima}).`);
  }
  if (produto.totalAvaliacoes < criterios.avaliacoesMinimas) {
    reprovacoes.push(
      `Só ${produto.totalAvaliacoes} avaliações; o mínimo é ${criterios.avaliacoesMinimas}.`,
    );
  }
  if (produto.precoAtual > criterios.precoMaximo) {
    reprovacoes.push(`Preço R$ ${produto.precoAtual} acima do máximo (R$ ${criterios.precoMaximo}).`);
  }
  if (!criterios.reputacoesAceitas.includes(produto.reputacaoVendedor)) {
    reprovacoes.push('Vendedor sem reputação confiável (precisa ser loja oficial, MercadoLíder ou verde).');
  }
  if (produto.motivo.trim().length < criterios.motivoMinimoCaracteres) {
    reprovacoes.push(
      `Motivo da indicação muito curto (mínimo de ${criterios.motivoMinimoCaracteres} caracteres).`,
    );
  }

  return { aprovado: reprovacoes.length === 0, reprovacoes };
}

/**
 * Nota usada na ordem "Recomendados": qualidade pesa mais que desconto,
 * para um produto mediano com 60% de desconto não passar na frente de um ótimo.
 */
export function pontuacaoSoneca(produto: Produto): number {
  const qualidade = Math.max(0, produto.avaliacao - 4) * 50; // 4,5 -> 25 | 5,0 -> 50
  const popularidade = Math.min(Math.log10(Math.max(produto.totalAvaliacoes, 1)), 5) * 6; // até 30
  const desconto = Math.min(calcularDesconto(produto), 60) * 0.4; // até 24
  const escolha = produto.escolhaDoSoneca ? 15 : 0;
  return Math.round(qualidade + popularidade + desconto + escolha);
}
