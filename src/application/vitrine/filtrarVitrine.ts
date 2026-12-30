import type { CategoriaId } from '../../domain/produto/Produto.ts';
import type { FiltroVitrine, ItemVitrine, OrdemVitrine } from './tipos.ts';

function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

const COMPARADORES: Record<OrdemVitrine, (a: ItemVitrine, b: ItemVitrine) => number> = {
  recomendados: (a, b) => b.pontuacao - a.pontuacao,
  'maior-desconto': (a, b) => b.desconto - a.desconto || b.pontuacao - a.pontuacao,
  'menor-preco': (a, b) => a.produto.precoAtual - b.produto.precoAtual,
};

export function ordenarVitrine(itens: readonly ItemVitrine[], ordem: OrdemVitrine): ItemVitrine[] {
  return [...itens].sort(COMPARADORES[ordem]);
}

export function filtrarVitrine(itens: readonly ItemVitrine[], filtro: FiltroVitrine): ItemVitrine[] {
  const termos = normalizar(filtro.busca).split(/\s+/).filter(Boolean);

  const filtrados = itens.filter(({ produto }) => {
    if (filtro.categoria !== 'todas' && produto.categoria !== filtro.categoria) return false;
    if (termos.length === 0) return true;
    const texto = normalizar([produto.titulo, produto.motivo, ...produto.destaques].join(' '));
    return termos.every((termo) => texto.includes(termo));
  });

  return ordenarVitrine(filtrados, filtro.ordem);
}

export function contarPorCategoria(itens: readonly ItemVitrine[]): Partial<Record<CategoriaId, number>> {
  const contagem: Partial<Record<CategoriaId, number>> = {};
  for (const { produto } of itens) {
    contagem[produto.categoria] = (contagem[produto.categoria] ?? 0) + 1;
  }
  return contagem;
}
