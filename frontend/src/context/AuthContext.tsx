import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { login as loginApi, logout as logoutApi, refresh, register as registerApi, type AuthUser } from '@/api/services/auth.api';

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (email: string, password: string) => Promise<AuthUser & { devVerificationToken?: string }>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);
let sessionRestorePromise: Promise<AuthUser | null> | null = null;

function restoreSession(): Promise<AuthUser | null> {
  sessionRestorePromise ??= refresh().then((response) => response.user).catch(() => null);
  return sessionRestorePromise;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    restoreSession().then((restoredUser) => {
      if (active) {
        setUser(restoredUser);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const response = await loginApi(email, password);
    setUser(response.user);
    return response.user;
  }, []);

  const register = useCallback(async (email: string, password: string) => {
    const response = await registerApi(email, password);
    return { ...response.user, devVerificationToken: response.devVerificationToken };
  }, []);

  const logout = useCallback(async () => {
    await logoutApi();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), isLoading, login, register, logout }), [user, isLoading, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
};
