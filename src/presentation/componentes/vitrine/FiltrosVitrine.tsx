import { Search } from 'lucide-react';
import { CATEGORIAS, ORDENS, type CategoriaId, type FiltroVitrine, type OrdemVitrine } from '../../../application/index.ts';
import { iconeDaCategoria } from './categoriasVisuais.ts';
import estilos from './FiltrosVitrine.module.css';

interface Props {
  readonly filtro: FiltroVitrine;
  readonly contagem: Partial<Record<CategoriaId, number>>;
  readonly total: number;
  readonly aoAlterar: (alteracao: Partial<FiltroVitrine>) => void;
}

export function FiltrosVitrine({ filtro, contagem, total, aoAlterar }: Props) {
  const categoriasComProduto = CATEGORIAS.filter((categoria) => (contagem[categoria.id] ?? 0) > 0);

  return (
    <div className={estilos.filtros}>
      <div className={estilos.ferramentas}>
        <label className={estilos.busca}>
          <span className="so-leitor">Buscar produto</span>
          <Search size={18} aria-hidden />
          <input
            type="search"
            placeholder="Buscar: fone, SSD, carregador..."
            value={filtro.busca}
            onChange={(evento) => aoAlterar({ busca: evento.target.value })}
          />
        </label>

        <label className={estilos.ordem}>
          <span className="so-leitor">Ordenar por</span>
          <select
            value={filtro.ordem}
            onChange={(evento) => aoAlterar({ ordem: evento.target.value as OrdemVitrine })}
          >
            {ORDENS.map((ordem) => (
              <option key={ordem.id} value={ordem.id}>
                {ordem.nome}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={estilos.categorias} role="group" aria-label="Filtrar por categoria">
        <button
          type="button"
          className={estilos.chip}
          aria-pressed={filtro.categoria === 'todas'}
          onClick={() => aoAlterar({ categoria: 'todas' })}
        >
          Todas <span className={estilos.contagem}>{total}</span>
        </button>
        {categoriasComProduto.map((categoria) => {
          const Icone = iconeDaCategoria(categoria.id);
          return (
            <button
              key={categoria.id}
              type="button"
              className={estilos.chip}
              aria-pressed={filtro.categoria === categoria.id}
              onClick={() => aoAlterar({ categoria: categoria.id })}
            >
              <Icone size={16} aria-hidden />
              {categoria.nome}
              <span className={estilos.contagem}>{contagem[categoria.id]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
