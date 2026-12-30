import { BellRing, Send, Zap } from 'lucide-react';
import { useDependencias } from '../contexto/Dependencias.tsx';
import estilos from './ChamadaTelegram.module.css';

export function ChamadaTelegram() {
  const { site } = useDependencias();

  return (
    <section className={`container ${estilos.secao}`} aria-labelledby="titulo-telegram">
      <div className={estilos.faixa}>
        <img src={site.avatar} alt="" width={120} height={120} className={estilos.avatar} />
        <div className={estilos.texto}>
          <h2 id="titulo-telegram" className={estilos.titulo}>
            Oferta boa acaba rápido.
          </h2>
          <p>
            No grupo do Telegram eu aviso na hora, inclusive as relâmpago que somem antes de chegar aqui.
          </p>
          <ul className={estilos.vantagens}>
            <li>
              <Zap size={16} aria-hidden /> Ofertas relâmpago
            </li>
            <li>
              <BellRing size={16} aria-hidden /> Aviso no celular
            </li>
          </ul>
        </div>
        <a href={site.telegramUrl} className="botao botao--telegram" target="_blank" rel="noopener noreferrer">
          <Send size={18} aria-hidden /> Entrar no grupo grátis
        </a>
      </div>
    </section>
  );
}
