import { Info, SearchX } from 'lucide-react';
import { useDependencias } from '../../contexto/Dependencias.tsx';
import { useVitrine } from '../../hooks/useVitrine.ts';
import { CartaoProduto } from './CartaoProduto.tsx';
import { FiltrosVitrine } from './FiltrosVitrine.tsx';
import estilos from './Vitrine.module.css';

export function Vitrine() {
  const { site } = useDependencias();
  const { estado, filtro, itens, total, contagem, alterarFiltro, limparFiltros } = useVitrine();

  return (
    <section id="ofertas" className="secao" aria-labelledby="titulo-ofertas">
      <div className="container">
        <div className={estilos.topo}>
          <div>
            <p className="secao-olho">Vitrine do Soneca</p>
            <h2 id="titulo-ofertas" className="secao-titulo">
              Ofertas selecionadas a dedo
            </h2>
          </div>
        </div>

        {estado.tipo === 'pronto' && estado.catalogo.temExemplos && (
          <p className={estilos.avisoExemplo} role="note">
            <Info size={18} aria-hidden />
            <span>
              <strong>Modo demonstração:</strong> estes produtos são exemplos e os preços são aproximados. Troque
              pelos seus links em <code>src/infrastructure/catalogo/produtos.json</code>
              {!site.telegramConfigurado && (
                <>
                  {' '}
                  e configure o grupo do Telegram em <code>.env</code>
                </>
              )}
              .
            </span>
          </p>
        )}

        {estado.tipo === 'carregando' && (
          <div className={estilos.grade} aria-busy="true" aria-label="Carregando ofertas">
            {Array.from({ length: 6 }, (_, indice) => (
              <div key={indice} className={estilos.esqueleto} />
            ))}
          </div>
        )}

        {estado.tipo === 'erro' && (
          <div className={estilos.vazio} role="alert">
            <SearchX size={36} aria-hidden />
            <h3>Não consegui carregar as ofertas</h3>
            <p>{estado.mensagem}</p>
          </div>
        )}

        {estado.tipo === 'pronto' && (
          <>
            <FiltrosVitrine filtro={filtro} contagem={contagem} total={total} aoAlterar={alterarFiltro} />

            <p className={estilos.resumo} aria-live="polite">
              {itens.length === 1 ? '1 oferta encontrada' : `${itens.length} ofertas encontradas`}
            </p>

            {itens.length > 0 ? (
              <ul className={estilos.grade}>
                {itens.map((item) => (
                  <li key={item.produto.id}>
                    <CartaoProduto item={item} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className={estilos.vazio}>
                <span className={estilos.vazioZz} aria-hidden>
                  Zzz
                </span>
                <h3>Nada por aqui com esses filtros</h3>
                <p>Tente outra busca ou veja todas as categorias.</p>
                <button type="button" className="botao botao--fantasma botao--pequeno" onClick={limparFiltros}>
                  Limpar filtros
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
