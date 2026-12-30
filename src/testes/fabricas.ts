import type { Produto } from '../domain/produto/Produto.ts';

/** Produto válido e aprovado na curadoria; sobrescreva só o que o teste precisa. */
export function criarProduto(alteracoes: Partial<Produto> = {}): Produto {
  return {
    id: 'MLB123',
    titulo: 'Fone Bluetooth de teste',
    categoria: 'audio',
    link: 'https://produto.mercadolivre.com.br/MLB-123-fone',
    imagem: null,
    precoAtual: 100,
    precoOriginal: 150,
    avaliacao: 4.7,
    totalAvaliacoes: 1000,
    reputacaoVendedor: 'loja-oficial',
    motivo: 'Um motivo honesto e longo o suficiente para passar.',
    destaques: [],
    selos: [],
    escolhaDoSoneca: false,
    verificadoEm: '2026-12-30',
    exemplo: false,
    ...alteracoes,
  };
}
