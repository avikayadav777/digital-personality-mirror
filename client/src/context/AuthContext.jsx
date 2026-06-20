import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { api, setAuthToken } from "../services/api";
import { ensureCsrfToken } from "../services/csrf";

const AuthContext = createContext(null);
const STORAGE_KEY = "dpm_auth";

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, accessToken: null };
    const parsed = JSON.parse(raw);
    setAuthToken(parsed.accessToken);
    return parsed;
  });

  const persist = (next) => {
    setAuth(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setAuthToken(next.accessToken);
  };

  const signup = useCallback(async (payload) => {
    await ensureCsrfToken();
    const { data } = await api.post("/auth/signup", payload);
    persist(data);
  }, []);

  const login = useCallback(async (payload) => {
    await ensureCsrfToken();
    const { data } = await api.post("/auth/login", payload);
    persist(data);
  }, []);

  const logout = useCallback(() => {
    ensureCsrfToken().then(() => api.post("/auth/logout")).catch(() => null);
    persist({ user: null, accessToken: null });
  }, []);

  const restoreSession = useCallback(async () => {
    try {
      await ensureCsrfToken();
      const { data } = await api.post("/auth/refresh");
      persist({ user: data.user, accessToken: data.accessToken });
      return true;
    } catch {
      persist({ user: null, accessToken: null });
      return false;
    }
  }, []);

  const hydrateUser = useCallback(async () => {
    if (!auth.accessToken) return false;
    try {
      const { data } = await api.get("/auth/me");
      persist({ user: data.user, accessToken: auth.accessToken });
      return true;
    } catch {
      return false;
    }
  }, [auth.accessToken]);

  const value = useMemo(
    () => ({
      ...auth,
      isAuthenticated: Boolean(auth.accessToken),
      signup,
      login,
      logout,
      restoreSession,
      hydrateUser,
    }),
    [auth, hydrateUser, login, logout, restoreSession, signup]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
