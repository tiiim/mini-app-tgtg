import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { authenticate, AuthResult, UserRole, initTelegramWebApp } from '../services/telegramAuth';

interface AuthContextType {
  role: UserRole;
  user: AuthResult['user'];
  initData: string | null;
  isLoading: boolean;
  error: string | null;
  isDemo: boolean;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>('user');
  const [user, setUser] = useState<AuthResult['user']>(null);
  const [initData, setInitData] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemo, setIsDemo] = useState(false);

  const loadAuth = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Инициализируем Telegram WebApp
      initTelegramWebApp();

      const result = await authenticate();
      setRole(result.role);
      setUser(result.user);
      setInitData(result.initData);
      setIsDemo(result.isDemo);
    } catch (err) {
      setError('Ошибка авторизации');
      console.error('[Auth] Ошибка при авторизации:', err);
      // В случае ошибки — роль пользователя по умолчанию
      setRole('user');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAuth();
  }, [loadAuth]);

  const refreshAuth = useCallback(async () => {
    await loadAuth();
  }, [loadAuth]);

  return (
    <AuthContext.Provider value={{
      role,
      user,
      initData,
      isLoading,
      error,
      isDemo,
      refreshAuth,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Хук для проверки административных прав
export function useIsAdmin(): boolean {
  const { role } = useAuth();
  return role === 'admin';
}