export const CATEGORIAS = [
  { id: 'audio', nome: 'Áudio' },
  { id: 'perifericos', nome: 'Periféricos' },
  { id: 'energia', nome: 'Carregadores' },
  { id: 'casa-inteligente', nome: 'Casa inteligente' },
  { id: 'armazenamento', nome: 'Armazenamento' },
  { id: 'vestiveis', nome: 'Relógios e pulseiras' },
] as const;

export type Categoria = (typeof CATEGORIAS)[number];
export type CategoriaId = Categoria['id'];

export const REPUTACOES = ['loja-oficial', 'mercado-lider', 'reputacao-verde', 'outra'] as const;
export type ReputacaoVendedor = (typeof REPUTACOES)[number];

export const SELOS = ['full', 'frete-gratis'] as const;
export type Selo = (typeof SELOS)[number];

export interface Produto {
  readonly id: string;
  readonly titulo: string;
  readonly categoria: CategoriaId;
  /** Link final, já com a tag de afiliado. */
  readonly link: string;
  readonly imagem: string | null;
  readonly precoAtual: number;
  readonly precoOriginal: number | null;
  /** Nota de 0 a 5 no Mercado Livre. */
  readonly avaliacao: number;
  readonly totalAvaliacoes: number;
  readonly reputacaoVendedor: ReputacaoVendedor;
  /** Por que eu recomendo: escrito à mão, é o que diferencia a curadoria. */
  readonly motivo: string;
  readonly destaques: readonly string[];
  readonly selos: readonly Selo[];
  readonly escolhaDoSoneca: boolean;
  /** Data (AAAA-MM-DD) em que o preço foi conferido. */
  readonly verificadoEm: string;
  /** Produto de demonstração, para ser trocado por um link real. */
  readonly exemplo: boolean;
}

export function buscarCategoria(id: CategoriaId): Categoria {
  return CATEGORIAS.find((categoria) => categoria.id === id) ?? CATEGORIAS[0];
}
