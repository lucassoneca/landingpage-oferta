import { describe, expect, it } from 'vitest';
import { criarProduto } from '../../testes/fabricas.ts';
import { avaliarProduto, CRITERIOS_CURADORIA, pontuacaoSoneca } from './curadoria.ts';
import { calcularDesconto } from './preco.ts';

describe('calcularDesconto', () => {
  it('calcula o percentual arredondado', () => {
    expect(calcularDesconto({ precoAtual: 129.9, precoOriginal: 199.9 })).toBe(35);
  });

  it('é zero sem preço anterior ou quando o "desconto" é falso', () => {
    expect(calcularDesconto({ precoAtual: 100, precoOriginal: null })).toBe(0);
    expect(calcularDesconto({ precoAtual: 100, precoOriginal: 90 })).toBe(0);
  });
});

describe('avaliarProduto', () => {
  it('aprova um produto que cumpre todos os critérios', () => {
    expect(avaliarProduto(criarProduto())).toEqual({ aprovado: true, reprovacoes: [] });
  });

  it.each([
    ['nota baixa', { avaliacao: 4.4 }],
    ['poucas avaliações', { totalAvaliacoes: 99 }],
    ['caro demais', { precoAtual: CRITERIOS_CURADORIA.precoMaximo + 1 }],
    ['vendedor sem reputação', { reputacaoVendedor: 'outra' as const }],
    ['sem motivo de verdade', { motivo: 'É bom.' }],
  ])('reprova: %s', (_, alteracao) => {
    const resultado = avaliarProduto(criarProduto(alteracao));
    expect(resultado.aprovado).toBe(false);
    expect(resultado.reprovacoes).toHaveLength(1);
  });

  it('lista todos os problemas de uma vez', () => {
    const resultado = avaliarProduto(criarProduto({ avaliacao: 3, totalAvaliacoes: 2, precoAtual: 900 }));
    expect(resultado.reprovacoes).toHaveLength(3);
  });

  it('aceita exatamente os valores mínimos', () => {
    const limite = criarProduto({
      avaliacao: CRITERIOS_CURADORIA.avaliacaoMinima,
      totalAvaliacoes: CRITERIOS_CURADORIA.avaliacoesMinimas,
      precoAtual: CRITERIOS_CURADORIA.precoMaximo,
    });
    expect(avaliarProduto(limite).aprovado).toBe(true);
  });
});

describe('pontuacaoSoneca', () => {
  it('coloca qualidade acima de desconto alto', () => {
    const otimo = criarProduto({ avaliacao: 4.9, totalAvaliacoes: 20000, precoOriginal: 110 });
    const mediano = criarProduto({ avaliacao: 4.5, totalAvaliacoes: 150, precoOriginal: 300 });
    expect(pontuacaoSoneca(otimo)).toBeGreaterThan(pontuacaoSoneca(mediano));
  });

  it('dá bônus para a escolha do Soneca', () => {
    expect(pontuacaoSoneca(criarProduto({ escolhaDoSoneca: true }))).toBeGreaterThan(
      pontuacaoSoneca(criarProduto()),
    );
  });
});
