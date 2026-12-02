// Сервис авторизации через Telegram WebApp
// В продакшене проверка подписи initData происходит на сервере.
// Здесь — только frontend-часть для получения initData и локальный демо-режим.

export type UserRole = 'user' | 'admin';

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
}

export interface AuthData {
  user: TelegramUser | null;
  role: UserRole;
  initData: string | null;
  isLoading: boolean;
  error: string | null;
}

// Список Telegram ID администраторов из переменной окружения
// В продакшене это проверяется на сервере, здесь — только для демо-режима
function getAdminIds(): number[] {
  const envAdminIds = import.meta.env.VITE_ADMIN_TELEGRAM_IDS;
  if (!envAdminIds) return [];
  return envAdminIds.split(',').map(id => parseInt(id.trim(), 10)).filter(id => !isNaN(id));
}

// Проверка, является ли пользователь администратором (только для демо-режима)
// В продакшене роль определяется сервером на основе проверенного initData
export function checkIsAdmin(telegramId: number): boolean {
  const adminIds = getAdminIds();
  return adminIds.includes(telegramId);
}

// Получение initData из Telegram WebApp
export function getTelegramInitData(): string | null {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp?.initData) {
    return window.Telegram.WebApp.initData;
  }
  return null;
}

// Получение пользователя из Telegram WebApp (unsafe - только для UI)
// Не используйте для проверки прав доступа!
export function getTelegramUserUnsafe(): TelegramUser | null {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp?.initDataUnsafe?.user) {
    return window.Telegram.WebApp.initDataUnsafe.user;
  }
  return null;
}

// Готовность Telegram WebApp
export function isTelegramWebAppReady(): boolean {
  return typeof window !== 'undefined' && !!window.Telegram?.WebApp;
}

// Инициализация Telegram WebApp (расширяет на весь экран и т.д.)
export function initTelegramWebApp(): void {
  if (isTelegramWebAppReady() && window.Telegram) {
    window.Telegram.WebApp.ready();
    window.Telegram.WebApp.expand();
  }
}

// Локальный демо-режим для разработки
// Управляется через VITE_DEV_ROLE (только в development mode)
export function getDevRole(): UserRole | null {
  if (import.meta.env.DEV) {
    const devRole = import.meta.env.VITE_DEV_ROLE;
    if (devRole === 'admin' || devRole === 'user') {
      return devRole;
    }
  }
  return null;
}

// Тип результата авторизации
export interface AuthResult {
  role: UserRole;
  user: TelegramUser | null;
  initData: string | null;
  isDemo: boolean;
}

// Основная функция авторизации
// В продакшене должна вызывать API для проверки initData
export async function authenticate(): Promise<AuthResult> {
  // 1. Сначала проверяем демо-режим (только в development)
  const devRole = getDevRole();
  if (devRole) {
    const mockUser: TelegramUser = {
      id: devRole === 'admin' ? 999999999 : 123456789,
      first_name: devRole === 'admin' ? 'Admin' : 'User',
      last_name: 'Demo',
      username: devRole === 'admin' ? 'admin_demo' : 'user_demo',
    };
    return {
      role: devRole,
      user: mockUser,
      initData: 'demo_init_data',
      isDemo: true,
    };
  }

  // 2. В продакшене — отправляем initData на сервер для проверки
  // Здесь заглушка для будущего API вызова
  const initData = getTelegramInitData();
  const unsafeUser = getTelegramUserUnsafe();

  if (!initData || !unsafeUser) {
    // Telegram WebApp не доступен или не инициализирован
    // В продакшене это ошибка авторизации
    return {
      role: 'user',
      user: null,
      initData: null,
      isDemo: false,
    };
  }

  // TODO: В продакшене здесь должен быть вызов API:
  // const response = await fetch('/api/auth/verify', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ initData })
  // });
  // const { role, user } = await response.json();
  // return { role, user, initData, isDemo: false };

  // Временная логика для разработки (НЕ БЕЗОПАСНА для продакшена!)
  // Только для демонстрации интерфейса до подключения сервера
  const isAdmin = checkIsAdmin(unsafeUser.id);
  return {
    role: isAdmin ? 'admin' : 'user',
    user: unsafeUser,
    initData,
    isDemo: false,
  };
}