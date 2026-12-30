import { createContext, useContext, type ReactNode } from 'react';
import type { ServicoVitrine } from '../../application/index.ts';

/** O que a tela precisa saber do site. Quem preenche é o main.tsx. */
export interface InformacoesSite {
  readonly nome: string;
  readonly avatar: string;
  readonly telegramUrl: string;
  readonly telegramConfigurado: boolean;
}

export interface Dependencias {
  readonly vitrine: ServicoVitrine;
  readonly site: InformacoesSite;
}

const ContextoDependencias = createContext<Dependencias | null>(null);

export function ProvedorDependencias({ valor, children }: { valor: Dependencias; children: ReactNode }) {
  return <ContextoDependencias value={valor}>{children}</ContextoDependencias>;
}

export function useDependencias(): Dependencias {
  const dependencias = useContext(ContextoDependencias);
  if (!dependencias) throw new Error('useDependencias precisa estar dentro de <ProvedorDependencias>.');
  return dependencias;
}
