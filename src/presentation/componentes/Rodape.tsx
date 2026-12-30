import { Send } from 'lucide-react';
import { useDependencias } from '../contexto/Dependencias.tsx';
import estilos from './Rodape.module.css';

export function Rodape() {
  const { site } = useDependencias();
  const ano = new Date().getFullYear();

  return (
    <footer className={estilos.rodape}>
      <div className={`container ${estilos.interno}`}>
        <div className={estilos.marca}>
          <img src={site.avatar} alt="" width={44} height={44} />
          <div>
            <p className={estilos.nome}>{site.nome}</p>
            <p className={estilos.slogan}>As melhores ofertas de tech com os menores preços.</p>
          </div>
        </div>

        <a href={site.telegramUrl} className={estilos.telegram} target="_blank" rel="noopener noreferrer">
          <Send size={16} aria-hidden /> Grupo no Telegram
        </a>
      </div>

      <div className={`container ${estilos.aviso}`}>
        <p>
          Este site participa do Programa de Afiliados do Mercado Livre. Ao comprar pelos links, eu posso receber
          uma comissão, sem nenhum custo extra para você. Preços e disponibilidade podem mudar a qualquer momento
          no Mercado Livre.
        </p>
        <p>
          © {ano} {site.nome}. Site independente, não operado pelo Mercado Livre.
        </p>
      </div>
    </footer>
  );
}
