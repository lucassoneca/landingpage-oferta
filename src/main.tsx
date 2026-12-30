import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fredoka';
import '@fontsource-variable/inter';
import './presentation/estilos/tokens.css';
import './presentation/estilos/base.css';

import { criarServicoVitrine } from './application/index.ts';
import { criarGeradorLinkAfiliado } from './infrastructure/afiliado/linkAfiliado.ts';
import { criarProdutoRepositoryLocal } from './infrastructure/catalogo/ProdutoRepositoryLocal.ts';
import { lerConfiguracaoAmbiente } from './infrastructure/config/ambiente.ts';
import { App } from './presentation/App.tsx';
import { ProvedorDependencias, type Dependencias } from './presentation/contexto/Dependencias.tsx';

// Raiz de composição: o único arquivo que conhece todas as camadas.
const ambiente = lerConfiguracaoAmbiente();
const repositorio = criarProdutoRepositoryLocal(criarGeradorLinkAfiliado(ambiente.tagAfiliado));

const dependencias: Dependencias = {
  vitrine: criarServicoVitrine(repositorio),
  site: {
    nome: 'Soneca da Promoção',
    avatar: '/soneca.jpg',
    telegramUrl: ambiente.telegramUrl,
    telegramConfigurado: ambiente.telegramConfigurado,
  },
};

const raiz = document.getElementById('root');
if (!raiz) throw new Error('Elemento #root não encontrado no index.html.');

createRoot(raiz).render(
  <StrictMode>
    <ProvedorDependencias valor={dependencias}>
      <App />
    </ProvedorDependencias>
  </StrictMode>,
);
