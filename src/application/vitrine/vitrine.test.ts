import { describe, expect, it } from 'vitest';
import { criarProduto } from '../../testes/fabricas.ts';
import { criarServicoVitrine } from './servicoVitrine.ts';
import { contarPorCategoria, filtrarVitrine } from './filtrarVitrine.ts';
import { FILTRO_INICIAL, type ItemVitrine } from './tipos.ts';

const fone = criarProduto({ id: 'fone', titulo: 'Fone Bluetooth', precoAtual: 120, precoOriginal: 200 });
const mouse = criarProduto({ id: 'mouse', titulo: 'Mouse sem fio', categoria: 'perifericos', precoAtual: 50, precoOriginal: 55 });
const ruim = criarProduto({ id: 'ruim', titulo: 'Fone genérico', avaliacao: 3.9 });

async function carregar(...produtos: ReturnType<typeof criarProduto>[]) {
  return criarServicoVitrine({ listarTodos: async () => produtos }).carregarCatalogo();
}

describe('criarServicoVitrine', () => {
  it('mostra só os produtos aprovados e guarda os reprovados com o motivo', async () => {
    const catalogo = await carregar(fone, mouse, ruim);
    expect(catalogo.itens.map((item) => item.produto.id)).not.toContain('ruim');
    expect(catalogo.reprovados).toHaveLength(1);
    expect(catalogo.reprovados[0]?.motivos[0]).toMatch(/Nota/);
  });

  it('avisa quando há produtos de exemplo', async () => {
    expect((await carregar(fone)).temExemplos).toBe(false);
    expect((await carregar(criarProduto({ exemplo: true }))).temExemplos).toBe(true);
  });
});

describe('filtrarVitrine', () => {
  let itens: readonly ItemVitrine[];

  it('filtra por categoria', async () => {
    itens = (await carregar(fone, mouse)).itens;
    const resultado = filtrarVitrine(itens, { ...FILTRO_INICIAL, categoria: 'perifericos' });
    expect(resultado.map((item) => item.produto.id)).toEqual(['mouse']);
  });

  it('busca sem diferenciar acento e maiúsculas', async () => {
    itens = (await carregar(fone, criarProduto({ id: 'echo', titulo: 'Caixa inteligente', motivo: 'Controla a iluminação da casa por voz.' }))).itens;
    const resultado = filtrarVitrine(itens, { ...FILTRO_INICIAL, busca: 'ILUMINACAO' });
    expect(resultado.map((item) => item.produto.id)).toEqual(['echo']);
  });

  it('ordena por menor preço e por maior desconto', async () => {
    itens = (await carregar(fone, mouse)).itens;
    expect(filtrarVitrine(itens, { ...FILTRO_INICIAL, ordem: 'menor-preco' })[0]?.produto.id).toBe('mouse');
    expect(filtrarVitrine(itens, { ...FILTRO_INICIAL, ordem: 'maior-desconto' })[0]?.produto.id).toBe('fone');
  });

  it('conta produtos por categoria', async () => {
    itens = (await carregar(fone, mouse)).itens;
    expect(contarPorCategoria(itens)).toEqual({ audio: 1, perifericos: 1 });
  });
});
