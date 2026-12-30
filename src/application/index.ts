// Porta de entrada da camada de aplicação: a tela importa só daqui.
export { criarServicoVitrine } from './vitrine/servicoVitrine.ts';
export type { ServicoVitrine } from './vitrine/servicoVitrine.ts';
export { filtrarVitrine, contarPorCategoria } from './vitrine/filtrarVitrine.ts';
export { FILTRO_INICIAL, ORDENS } from './vitrine/tipos.ts';
export type { Catalogo, FiltroVitrine, ItemVitrine, OrdemVitrine, ProdutoReprovado } from './vitrine/tipos.ts';

// Do domínio, só o que a tela precisa mostrar.
export { CATEGORIAS, buscarCategoria } from '../domain/produto/Produto.ts';
export type { Categoria, CategoriaId, Produto, ReputacaoVendedor, Selo } from '../domain/produto/Produto.ts';
export { CRITERIOS_CURADORIA } from '../domain/produto/curadoria.ts';
