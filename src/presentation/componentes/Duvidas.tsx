import { ChevronDown } from 'lucide-react';
import { CRITERIOS_CURADORIA } from '../../application/index.ts';
import { formatarNota } from '../formatadores.ts';
import estilos from './Duvidas.module.css';

const PERGUNTAS = [
  {
    pergunta: 'Comprar pelo seu link fica mais caro?',
    resposta:
      'Não. O preço é exatamente o mesmo do Mercado Livre. Eu recebo uma pequena comissão do próprio Mercado Livre, sem nenhum custo extra para você.',
  },
  {
    pergunta: 'Quem vende e quem entrega?',
    resposta:
      'A compra acontece direto no Mercado Livre, com o vendedor do anúncio. Entrega, garantia, devolução e a Compra Garantida são todas de lá.',
  },
  {
    pergunta: 'Por que confiar nas suas indicações?',
    resposta: `Porque eu descarto a maioria das ofertas. Só entra produto com nota ${formatarNota(
      CRITERIOS_CURADORIA.avaliacaoMinima,
    )} ou mais, com mais de ${CRITERIOS_CURADORIA.avaliacoesMinimas} avaliações e de vendedor confiável. E eu escrevo o motivo de cada indicação.`,
  },
  {
    pergunta: 'O preço que aparece aqui é o preço final?',
    resposta:
      'Os preços mudam o tempo todo no Mercado Livre. Cada produto mostra a data em que eu conferi. Vale sempre o valor que aparecer no anúncio na hora da compra.',
  },
] as const;

export function Duvidas() {
  return (
    <section id="duvidas" className="secao" aria-labelledby="titulo-duvidas">
      <div className={`container ${estilos.grade}`}>
        <div>
          <p className="secao-olho">Dúvidas</p>
          <h2 id="titulo-duvidas" className="secao-titulo">
            Perguntas que sempre me fazem
          </h2>
        </div>

        <div className={estilos.lista}>
          {PERGUNTAS.map(({ pergunta, resposta }) => (
            <details key={pergunta} className={estilos.item}>
              <summary>
                {pergunta}
                <ChevronDown size={20} aria-hidden className={estilos.seta} />
              </summary>
              <p>{resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
