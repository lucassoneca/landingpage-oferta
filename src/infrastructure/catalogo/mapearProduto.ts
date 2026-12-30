import {
  CATEGORIAS,
  REPUTACOES,
  SELOS,
  type CategoriaId,
  type Produto,
  type ReputacaoVendedor,
  type Selo,
} from '../../domain/produto/Produto.ts';
import { ehLinkMercadoLivre, type GeradorLinkAfiliado } from '../afiliado/linkAfiliado.ts';

export class ErroCatalogo extends Error {
  override name = 'ErroCatalogo';
}

type Registro = Record<string, unknown>;

function ehRegistro(valor: unknown): valor is Registro {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

function criarLeitor(dto: Registro, referencia: string) {
  const falhar = (campo: string, regra: string): never => {
    throw new ErroCatalogo(`Catálogo: ${referencia}, campo "${campo}" ${regra}.`);
  };

  return {
    texto(campo: string): string {
      const valor = dto[campo];
      if (typeof valor !== 'string' || valor.trim() === '') return falhar(campo, 'deve ser um texto preenchido');
      return valor.trim();
    },
    numero(campo: string, minimo: number, maximo = Number.POSITIVE_INFINITY): number {
      const valor = dto[campo];
      if (typeof valor !== 'number' || !Number.isFinite(valor) || valor < minimo || valor > maximo) {
        return falhar(campo, `deve ser um número entre ${minimo} e ${maximo}`);
      }
      return valor;
    },
    numeroOpcional(campo: string): number | null {
      const valor = dto[campo];
      if (valor === undefined || valor === null) return null;
      if (typeof valor !== 'number' || !Number.isFinite(valor) || valor <= 0) {
        return falhar(campo, 'deve ser um número positivo ou ficar vazio');
      }
      return valor;
    },
    opcao<T extends string>(campo: string, opcoes: readonly T[]): T {
      const valor = dto[campo];
      if (typeof valor !== 'string' || !opcoes.includes(valor as T)) {
        return falhar(campo, `deve ser um destes: ${opcoes.join(', ')}`);
      }
      return valor as T;
    },
    listaDeOpcoes<T extends string>(campo: string, opcoes: readonly T[]): T[] {
      const valor = dto[campo] ?? [];
      if (!Array.isArray(valor) || valor.some((item) => !opcoes.includes(item as T))) {
        return falhar(campo, `deve ser uma lista com: ${opcoes.join(', ')}`);
      }
      return valor as T[];
    },
    listaDeTextos(campo: string): string[] {
      const valor = dto[campo] ?? [];
      if (!Array.isArray(valor) || valor.some((item) => typeof item !== 'string')) {
        return falhar(campo, 'deve ser uma lista de textos');
      }
      return valor.map((item: string) => item.trim()).filter(Boolean);
    },
    booleano(campo: string): boolean {
      const valor = dto[campo] ?? false;
      if (typeof valor !== 'boolean') return falhar(campo, 'deve ser true ou false');
      return valor;
    },
    data(campo: string): string {
      const valor = this.texto(campo);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return falhar(campo, 'deve estar no formato AAAA-MM-DD');
      return valor;
    },
    falhar,
  };
}

const IDS_CATEGORIA = CATEGORIAS.map((categoria) => categoria.id);

/** Converte um item do JSON em Produto, com mensagens de erro em português para quem edita o arquivo. */
export function mapearProduto(dto: unknown, posicao: number, gerarLink: GeradorLinkAfiliado): Produto {
  if (!ehRegistro(dto)) throw new ErroCatalogo(`Catálogo: o item ${posicao} não é um objeto.`);

  const referencia = `item ${posicao}${typeof dto.id === 'string' ? ` (${dto.id})` : ''}`;
  const ler = criarLeitor(dto, referencia);

  const link = ler.texto('link');
  if (!ehLinkMercadoLivre(link)) ler.falhar('link', 'deve ser um link https do Mercado Livre');

  const imagemBruta = dto.imagem;
  let imagem: string | null = null;
  if (typeof imagemBruta === 'string' && imagemBruta.trim() !== '') {
    imagem = imagemBruta.trim();
    if (!imagem.startsWith('https://')) ler.falhar('imagem', 'deve começar com https://');
  }

  return {
    id: ler.texto('id'),
    titulo: ler.texto('titulo'),
    categoria: ler.opcao<CategoriaId>('categoria', IDS_CATEGORIA),
    link: gerarLink(link),
    imagem,
    precoAtual: ler.numero('precoAtual', 0.01),
    precoOriginal: ler.numeroOpcional('precoOriginal'),
    avaliacao: ler.numero('avaliacao', 0, 5),
    totalAvaliacoes: ler.numero('totalAvaliacoes', 0),
    reputacaoVendedor: ler.opcao<ReputacaoVendedor>('reputacaoVendedor', REPUTACOES),
    motivo: ler.texto('motivo'),
    destaques: ler.listaDeTextos('destaques').slice(0, 3),
    selos: ler.listaDeOpcoes<Selo>('selos', SELOS),
    escolhaDoSoneca: ler.booleano('escolhaDoSoneca'),
    verificadoEm: ler.data('verificadoEm'),
    exemplo: ler.booleano('exemplo'),
  };
}

export function mapearCatalogo(dados: unknown, gerarLink: GeradorLinkAfiliado): Produto[] {
  if (!Array.isArray(dados)) throw new ErroCatalogo('Catálogo: o arquivo deve conter uma lista de produtos.');
  const produtos = dados.map((dto, indice) => mapearProduto(dto, indice + 1, gerarLink));

  const ids = new Set<string>();
  for (const produto of produtos) {
    if (ids.has(produto.id)) throw new ErroCatalogo(`Catálogo: o id "${produto.id}" aparece mais de uma vez.`);
    ids.add(produto.id);
  }
  return produtos;
}
