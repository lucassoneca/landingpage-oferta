import type { Produto } from './Produto.ts';

/** Desconto em % inteiro. Zero quando não há preço anterior ou ele não é maior que o atual. */
export function calcularDesconto(produto: Pick<Produto, 'precoAtual' | 'precoOriginal'>): number {
  const { precoAtual, precoOriginal } = produto;
  if (precoOriginal === null || precoOriginal <= precoAtual || precoOriginal <= 0) return 0;
  return Math.round((1 - precoAtual / precoOriginal) * 100);
}
