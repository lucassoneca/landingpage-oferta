import { ShieldCheck, Star, Users, Wallet, type LucideIcon } from 'lucide-react';
import { CRITERIOS_CURADORIA } from '../../application/index.ts';
import { formatarNota, formatarPreco } from '../formatadores.ts';
import estilos from './ComoEscolho.module.css';

interface Criterio {
  readonly icone: LucideIcon;
  readonly titulo: string;
  readonly texto: string;
}

// Os números vêm do domínio: mudou a regra, o texto acompanha.
const { avaliacaoMinima, avaliacoesMinimas, precoMaximo } = CRITERIOS_CURADORIA;

const CRITERIOS: readonly Criterio[] = [
  {
    icone: Star,
    titulo: `Nota ${formatarNota(avaliacaoMinima)} ou mais`,
    texto: 'Só entra o que quem já comprou aprovou de verdade.',
  },
  {
    icone: Users,
    titulo: `Mais de ${avaliacoesMinimas} avaliações`,
    texto: 'Nota alta com meia dúzia de avaliações não conta. Precisa ter histórico.',
  },
  {
    icone: ShieldCheck,
    titulo: 'Vendedor confiável',
    texto: 'Loja oficial, MercadoLíder ou reputação verde. Nada de vendedor desconhecido.',
  },
  {
    icone: Wallet,
    titulo: `Até ${formatarPreco(precoMaximo).replace(',00', '')}`,
    texto: 'Tecnologia barata de verdade, que cabe no bolso sem parcelar a vida.',
  },
];

export function ComoEscolho() {
  return (
    <section id="como-escolho" className="secao" aria-labelledby="titulo-como-escolho">
      <div className="container">
        <p className="secao-olho">Curadoria</p>
        <h2 id="titulo-como-escolho" className="secao-titulo">
          Como eu escolho cada produto
        </h2>
        <p className="secao-descricao">
          Tem muita oferta por aí que é só desconto em cima de produto ruim. Antes de aparecer aqui, todo item
          passa por estes quatro filtros e ganha um motivo escrito por mim.
        </p>

        <ol className={estilos.grade}>
          {CRITERIOS.map(({ icone: Icone, titulo, texto }, indice) => (
            <li key={titulo} className={estilos.cartao}>
              <span className={estilos.numero} aria-hidden>
                0{indice + 1}
              </span>
              <span className={estilos.icone}>
                <Icone size={22} aria-hidden />
              </span>
              <h3 className={estilos.titulo}>{titulo}</h3>
              <p className={estilos.texto}>{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
