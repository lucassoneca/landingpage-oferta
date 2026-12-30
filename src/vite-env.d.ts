/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TELEGRAM_URL?: string;
  readonly VITE_ML_AFFILIATE_TAG?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '*.module.css' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}
