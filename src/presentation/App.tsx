import { Cabecalho } from './componentes/Cabecalho.tsx';
import { ChamadaTelegram } from './componentes/ChamadaTelegram.tsx';
import { ComoEscolho } from './componentes/ComoEscolho.tsx';
import { Duvidas } from './componentes/Duvidas.tsx';
import { Hero } from './componentes/Hero.tsx';
import { Rodape } from './componentes/Rodape.tsx';
import { Vitrine } from './componentes/vitrine/Vitrine.tsx';

export function App() {
  return (
    <>
      <a href="#conteudo" className="pular-link">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Vitrine />
        <ComoEscolho />
        <ChamadaTelegram />
        <Duvidas />
      </main>
      <Rodape />
    </>
  );
}
