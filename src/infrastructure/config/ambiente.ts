export interface ConfiguracaoAmbiente {
  readonly telegramUrl: string;
  readonly tagAfiliado: string;
  readonly telegramConfigurado: boolean;
}

const TELEGRAM_PADRAO = 'https://t.me/SEU_GRUPO';

/** Único lugar que lê variáveis de ambiente (arquivo .env, prefixo VITE_). */
export function lerConfiguracaoAmbiente(): ConfiguracaoAmbiente {
  const telegram = (import.meta.env.VITE_TELEGRAM_URL ?? '').trim();
  const telegramValido = /^https:\/\/(t\.me|telegram\.me)\/.+/.test(telegram) && telegram !== TELEGRAM_PADRAO;

  return {
    telegramUrl: telegramValido ? telegram : TELEGRAM_PADRAO,
    tagAfiliado: (import.meta.env.VITE_ML_AFFILIATE_TAG ?? '').trim(),
    telegramConfigurado: telegramValido,
  };
}
