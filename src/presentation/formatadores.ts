const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const compacto = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 });
const inteiro = new Intl.NumberFormat('pt-BR');
const nota = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const formatarPreco = (valor: number) => moeda.format(valor);
export const formatarQuantidade = (valor: number) => compacto.format(valor);
export const formatarInteiro = (valor: number) => inteiro.format(valor);
export const formatarNota = (valor: number) => nota.format(valor);

/** "2026-12-30" -> "30/12/2026", sem passar por Date (evita erro de fuso). */
export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${ano}`;
}
