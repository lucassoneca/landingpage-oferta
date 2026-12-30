import { Send } from 'lucide-react';
import { useDependencias } from '../contexto/Dependencias.tsx';
import estilos from './Cabecalho.module.css';

export function Cabecalho() {
  const { site } = useDependencias();
  const [primeiroNome, ...resto] = site.nome.split(' ');

  return (
    <header className={estilos.cabecalho}>
      <div className={`container ${estilos.interno}`}>
        <a href="#inicio" className={estilos.marca}>
          <img src={site.avatar} alt="" width={40} height={40} className={estilos.avatar} />
          <span className={estilos.nome}>
            {primeiroNome} <em>{resto.join(' ')}</em>
          </span>
        </a>

        <nav aria-label="Principal" className={estilos.navegacao}>
          <a href="#ofertas">Ofertas</a>
          <a href="#como-escolho">Como escolho</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>

        <a
          className="botao botao--telegram botao--pequeno"
          href={site.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Send size={16} aria-hidden />
          <span className={estilos.rotuloLongo}>Entrar no grupo</span>
          <span className={estilos.rotuloCurto}>Grupo</span>
        </a>
      </div>
    </header>
  );
}
