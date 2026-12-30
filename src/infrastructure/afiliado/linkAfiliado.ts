const DOMINIOS_ML = /(^|\.)(mercadolivre\.com(\.br)?|meli\.la)$/;

/** Aceita só https em domínios do Mercado Livre (o mesmo cuidado do botTelegram). */
export function ehLinkMercadoLivre(url: string): boolean {
  try {
    const { protocol, hostname } = new URL(url);
    return protocol === 'https:' && DOMINIOS_ML.test(hostname);
  } catch {
    return false;
  }
}

/** Links gerados pela barra de afiliados já carregam o rastreio. */
function ehLinkCurtoDeAfiliado(url: URL): boolean {
  return url.hostname === 'meli.la' || url.pathname.startsWith('/sec/');
}

export type GeradorLinkAfiliado = (url: string) => string;

/**
 * Anexa a tag de afiliado. Aceita o formato "chave=valor&..." (igual ao MERCADO_LIVRE_AFFILIATE_TAG
 * do bot) ou só o código, que vira tracking_id.
 */
export function criarGeradorLinkAfiliado(tag: string): GeradorLinkAfiliado {
  const tagLimpa = tag.trim().replace(/^[?&]/, '');

  return (url) => {
    if (!tagLimpa || !ehLinkMercadoLivre(url)) return url;
    const endereco = new URL(url);
    if (ehLinkCurtoDeAfiliado(endereco)) return url;

    const parametros = tagLimpa.includes('=')
      ? new URLSearchParams(tagLimpa)
      : new URLSearchParams({ tracking_id: tagLimpa });
    parametros.forEach((valor, chave) => endereco.searchParams.set(chave, valor));
    return endereco.toString();
  };
}
