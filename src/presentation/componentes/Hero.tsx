import { ArrowDown, BadgeCheck, Moon, Send, Star } from 'lucide-react';
import { CRITERIOS_CURADORIA } from '../../application/index.ts';
import { useDependencias } from '../contexto/Dependencias.tsx';
import { formatarNota, formatarPreco } from '../formatadores.ts';
import estilos from './Hero.module.css';

export function Hero() {
  const { site } = useDependencias();
  const { avaliacaoMinima, avaliacoesMinimas, precoMaximo } = CRITERIOS_CURADORIA;

  return (
    <section id="inicio" className={estilos.hero} aria-labelledby="titulo-hero">
      <div className={`container ${estilos.grade}`}>
        <div>
          <p className={estilos.olho}>
            <Moon size={16} aria-hidden /> Curadoria de tecnologia barata
          </p>
          <h1 id="titulo-hero" className={estilos.titulo}>
            Enquanto você dorme, eu <mark>caço as melhores ofertas</mark> de tech.
          </h1>
          <p className={estilos.descricao}>
            Aqui não entra qualquer coisa. Só produto bem avaliado, de vendedor confiável e com preço que
            vale a pena. Do jeito que eu escolheria para mim.
          </p>

          <div className={estilos.acoes}>
            <a href="#ofertas" className="botao botao--primario">
              Ver ofertas selecionadas <ArrowDown size={18} aria-hidden />
            </a>
            <a href={site.telegramUrl} className="botao botao--fantasma" target="_blank" rel="noopener noreferrer">
              <Send size={18} aria-hidden /> Receber no Telegram
            </a>
          </div>

          <ul className={estilos.numeros} aria-label="Critérios da curadoria">
            <li>
              <strong>{formatarNota(avaliacaoMinima)}★</strong>
              <span>nota mínima</span>
            </li>
            <li>
              <strong>+{avaliacoesMinimas}</strong>
              <span>avaliações reais</span>
            </li>
            <li>
              <strong>até {formatarPreco(precoMaximo).replace(',00', '')}</strong>
              <span>tecnologia barata</span>
            </li>
          </ul>
        </div>

        <div className={estilos.visual} aria-hidden>
          <div className={estilos.halo} />
          <figure className={estilos.moldura}>
            <img src={site.avatar} alt="" width={640} height={640} />
          </figure>
          <div className={`${estilos.etiqueta} ${estilos.etiquetaNota}`}>
            <Star size={18} fill="currentColor" className={estilos.iconeAmarelo} />
            <span>
              <strong>4,8</strong> de nota
            </span>
          </div>
          <div className={`${estilos.etiqueta} ${estilos.etiquetaDesconto}`}>
            <BadgeCheck size={18} className={estilos.iconeVerde} />
            <span>
              <strong>-35%</strong> e vendedor confiável
            </span>
          </div>
          <span className={estilos.zz}>Zz</span>
        </div>
      </div>
    </section>
  );
}
