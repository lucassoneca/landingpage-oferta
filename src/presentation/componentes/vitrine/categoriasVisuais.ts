import { BatteryCharging, HardDrive, Headphones, Lightbulb, Mouse, Watch, type LucideIcon } from 'lucide-react';
import type { CategoriaId } from '../../../application/index.ts';

interface VisualCategoria {
  readonly icone: LucideIcon;
  readonly gradiente: string;
}

const VISUAIS: Record<CategoriaId, VisualCategoria> = {
  audio: { icone: Headphones, gradiente: 'linear-gradient(135deg, #7b5cff, #ff4d8d)' },
  perifericos: { icone: Mouse, gradiente: 'linear-gradient(135deg, #2a7bff, #3fd8ff)' },
  energia: { icone: BatteryCharging, gradiente: 'linear-gradient(135deg, #ff9a1a, #ffd93b)' },
  'casa-inteligente': { icone: Lightbulb, gradiente: 'linear-gradient(135deg, #10b39a, #3ee08f)' },
  armazenamento: { icone: HardDrive, gradiente: 'linear-gradient(135deg, #4a3bd6, #3fd8ff)' },
  vestiveis: { icone: Watch, gradiente: 'linear-gradient(135deg, #ff4d8d, #ff9a1a)' },
};

export const iconeDaCategoria = (categoria: CategoriaId): LucideIcon => VISUAIS[categoria].icone;
export const gradienteDaCategoria = (categoria: CategoriaId): string => VISUAIS[categoria].gradiente;
