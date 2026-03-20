import { useCallback, useMemo, useState } from 'react';
import { loginApi } from '../services/authApi';
import { setApiToken } from '../services/jobApi';
import type { AuthState, LoginRequest } from '../types';

const STORAGE_KEY = 'jobdash.auth';

function readStoredAuth(): AuthState {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { token: null, user: null };
  }

  try {
    const parsed = JSON.parse(raw) as AuthState;
    return {
      token: parsed.token ?? null,
      user: parsed.user ?? null,
    };
  } catch {
    return { token: null, user: null };
  }
}

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>(() => {
    const initial = readStoredAuth();
    setApiToken(initial.token);
    return initial;
  });
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const persist = useCallback((next: AuthState) => {
    setAuth(next);
    if (next.token && next.user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    setApiToken(next.token);
  }, []);

  const login = useCallback(async (payload: LoginRequest): Promise<void> => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const result = await loginApi(payload);
      persist({ token: result.token, user: result.user });
    } catch (err) {
      setAuthError((err as Error).message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  }, [persist]);

  const logout = useCallback(() => {
    persist({ token: null, user: null });
  }, [persist]);

  const isAuthenticated = useMemo(() => Boolean(auth.token && auth.user), [auth.token, auth.user]);

  return {
    auth,
    authError,
    authLoading,
    isAuthenticated,
    login,
    logout,
    clearAuthError: () => setAuthError(null),
  };
}
