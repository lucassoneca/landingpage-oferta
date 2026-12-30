import { useState } from 'react';
import { BadgeCheck, Check, ExternalLink, Sparkles, Star, Truck, Zap } from 'lucide-react';
import { buscarCategoria, type ItemVitrine, type ReputacaoVendedor } from '../../../application/index.ts';
import { formatarData, formatarInteiro, formatarNota, formatarPreco, formatarQuantidade } from '../../formatadores.ts';
import { gradienteDaCategoria, iconeDaCategoria } from './categoriasVisuais.ts';
import estilos from './CartaoProduto.module.css';

const NOME_REPUTACAO: Record<ReputacaoVendedor, string> = {
  'loja-oficial': 'Loja oficial',
  'mercado-lider': 'MercadoLíder',
  'reputacao-verde': 'Vendedor bem avaliado',
  outra: 'Vendedor',
};

export function CartaoProduto({ item }: { item: ItemVitrine }) {
  const { produto, desconto } = item;
  const categoria = buscarCategoria(produto.categoria);
  const Icone = iconeDaCategoria(produto.categoria);
  const [imagemFalhou, setImagemFalhou] = useState(false);

  return (
    <article className={estilos.cartao}>
      <div className={estilos.midia}>
        {produto.imagem && !imagemFalhou ? (
          <img
            src={produto.imagem}
            alt={produto.titulo}
            loading="lazy"
            decoding="async"
            onError={() => setImagemFalhou(true)}
          />
        ) : (
          <div className={estilos.ilustracao} style={{ background: gradienteDaCategoria(produto.categoria) }} aria-hidden>
            <Icone strokeWidth={1.5} className={estilos.ilustracaoIcone} />
            <span className={estilos.ilustracaoZz}>Zz</span>
          </div>
        )}
        {desconto > 0 && <span className={estilos.desconto}>-{desconto}%</span>}
        {produto.escolhaDoSoneca && (
          <span className={estilos.escolha}>
            <Sparkles size={14} aria-hidden /> Escolha do Soneca
          </span>
        )}
      </div>

      <div className={estilos.corpo}>
        <p className={estilos.categoria}>{categoria.nome}</p>
        <h3 className={estilos.titulo}>{produto.titulo}</h3>

        <p
          className={estilos.nota}
          aria-label={`Nota ${formatarNota(produto.avaliacao)} de 5, com ${formatarInteiro(produto.totalAvaliacoes)} avaliações`}
        >
          <Star size={16} fill="currentColor" aria-hidden className={estilos.estrela} />
          <strong>{formatarNota(produto.avaliacao)}</strong>
          <span>({formatarQuantidade(produto.totalAvaliacoes)} avaliações)</span>
        </p>

        <p className={estilos.motivo}>
          <strong>Por que vale: </strong>
          {produto.motivo}
        </p>

        {produto.destaques.length > 0 && (
          <ul className={estilos.destaques}>
            {produto.destaques.map((destaque) => (
              <li key={destaque}>
                <Check size={15} aria-hidden /> {destaque}
              </li>
            ))}
          </ul>
        )}

        <ul className={estilos.selos} aria-label="Selos">
          <li className={estilos.selo}>
            <BadgeCheck size={13} aria-hidden /> {NOME_REPUTACAO[produto.reputacaoVendedor]}
          </li>
          {produto.selos.includes('full') && (
            <li className={`${estilos.selo} ${estilos.seloFull}`}>
              <Zap size={13} aria-hidden /> Full
            </li>
          )}
          {produto.selos.includes('frete-gratis') && (
            <li className={`${estilos.selo} ${estilos.seloFrete}`}>
              <Truck size={13} aria-hidden /> Frete grátis
            </li>
          )}
        </ul>

        <div className={estilos.rodape}>
          <p className={estilos.precos}>
            {produto.precoOriginal !== null && desconto > 0 && (
              <s className={estilos.precoAntigo}>
                <span className="so-leitor">De </span>
                {formatarPreco(produto.precoOriginal)}
              </s>
            )}
            <span className={estilos.preco}>
              <span className="so-leitor">Por </span>
              {formatarPreco(produto.precoAtual)}
            </span>
          </p>

          <a
            href={produto.link}
            className="botao botao--primario botao--bloco"
            target="_blank"
            rel="sponsored noopener noreferrer"
          >
            Ver no Mercado Livre <ExternalLink size={17} aria-hidden />
            <span className="so-leitor"> (abre em nova aba)</span>
          </a>
          <p className={estilos.verificado}>Preço conferido em {formatarData(produto.verificadoEm)}</p>
        </div>
      </div>
    </article>
  );
}
