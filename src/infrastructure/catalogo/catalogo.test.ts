import { describe, expect, it } from 'vitest';
import { avaliarProduto } from '../../domain/produto/curadoria.ts';
import { criarGeradorLinkAfiliado, ehLinkMercadoLivre } from '../afiliado/linkAfiliado.ts';
import { ErroCatalogo, mapearCatalogo, mapearProduto } from './mapearProduto.ts';
import produtosJson from './produtos.json';

const semTag = (url: string) => url;

const dtoValido = {
  id: 'MLB1',
  titulo: 'Fone',
  categoria: 'audio',
  link: 'https://produto.mercadolivre.com.br/MLB-1-fone',
  precoAtual: 100,
  avaliacao: 4.8,
  totalAvaliacoes: 500,
  reputacaoVendedor: 'loja-oficial',
  motivo: 'Motivo bem escrito e honesto para indicar.',
  verificadoEm: '2026-12-30',
};

describe('link de afiliado', () => {
  it('aceita só https em domínios do Mercado Livre', () => {
    expect(ehLinkMercadoLivre('https://produto.mercadolivre.com.br/MLB-1')).toBe(true);
    expect(ehLinkMercadoLivre('https://meli.la/abc')).toBe(true);
    expect(ehLinkMercadoLivre('http://produto.mercadolivre.com.br/MLB-1')).toBe(false);
    expect(ehLinkMercadoLivre('https://golpe.com/?mercadolivre.com.br')).toBe(false);
    expect(ehLinkMercadoLivre('https://mercadolivre.com.br.golpe.com/x')).toBe(false);
  });

  it('anexa a tag no formato do botTelegram', () => {
    const gerar = criarGeradorLinkAfiliado('matt_tool=123&matt_word=soneca');
    const link = new URL(gerar('https://produto.mercadolivre.com.br/MLB-1?x=1'));
    expect(link.searchParams.get('matt_tool')).toBe('123');
    expect(link.searchParams.get('matt_word')).toBe('soneca');
    expect(link.searchParams.get('x')).toBe('1');
  });

  it('usa tracking_id quando a tag é só um código', () => {
    const link = criarGeradorLinkAfiliado('ABC123')('https://produto.mercadolivre.com.br/MLB-1');
    expect(new URL(link).searchParams.get('tracking_id')).toBe('ABC123');
  });

  it('mantém links curtos de afiliado como estão', () => {
    const gerar = criarGeradorLinkAfiliado('matt_tool=123');
    expect(gerar('https://mercadolivre.com/sec/1a2b3c')).toBe('https://mercadolivre.com/sec/1a2b3c');
    expect(gerar('https://meli.la/xyz')).toBe('https://meli.la/xyz');
  });
});

describe('mapearProduto', () => {
  it('preenche os campos opcionais com valores padrão', () => {
    const produto = mapearProduto(dtoValido, 1, semTag);
    expect(produto).toMatchObject({ imagem: null, precoOriginal: null, selos: [], destaques: [], exemplo: false });
  });

  it.each([
    ['categoria inexistente', { categoria: 'roupas' }, /categoria/],
    ['link de outro site', { link: 'https://outraloja.com/produto' }, /link/],
    ['nota acima de 5', { avaliacao: 7 }, /avaliacao/],
    ['data em outro formato', { verificadoEm: '30/12/2026' }, /verificadoEm/],
    ['imagem sem https', { imagem: 'http://x.com/a.jpg' }, /imagem/],
  ])('recusa %s com mensagem clara', (_, alteracao, campo) => {
    expect(() => mapearProduto({ ...dtoValido, ...alteracao }, 3, semTag)).toThrow(campo);
  });

  it('recusa ids repetidos', () => {
    expect(() => mapearCatalogo([dtoValido, dtoValido], semTag)).toThrow(ErroCatalogo);
  });
});

describe('produtos.json', () => {
  const produtos = mapearCatalogo(produtosJson, semTag);

  it('tem produtos e todos são válidos', () => {
    expect(produtos.length).toBeGreaterThan(0);
  });

  it.each(produtos.map((produto) => [produto.titulo, produto] as const))(
    'passa na curadoria: %s',
    (_, produto) => {
      expect(avaliarProduto(produto).reprovacoes).toEqual([]);
    },
  );
});
