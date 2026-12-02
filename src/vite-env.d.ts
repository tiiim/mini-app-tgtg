/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ADMIN_TELEGRAM_IDS: string;
  readonly VITE_DEV_ROLE: 'user' | 'admin';
  readonly VITE_DEV_MODE: string;
  readonly DEV: boolean;
  readonly PROD: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface TelegramWebApp {
  initData: string;
  initDataUnsafe: {
    user?: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
      language_code?: string;
      is_premium?: boolean;
    };
  };
  ready(): void;
  expand(): void;
}

interface Telegram {
  WebApp: TelegramWebApp;
}

interface Window {
  Telegram?: Telegram;
}