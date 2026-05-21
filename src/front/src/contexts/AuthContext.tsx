import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { loginRequest, logoutRequest, meRequest, registerRequest } from "../services/auth";
import type { AuthUser, LoginPayload, RegisterPayload } from "../types/auth";

const TOKEN_KEY = "token";
const USER_KEY = "cohub:user";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isBootstrapping: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function persistSession(token: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      if (!localStorage.getItem(TOKEN_KEY)) {
        setIsBootstrapping(false);
        return;
      }

      try {
        const profile = await meRequest();
        setUser(profile);
        localStorage.setItem(USER_KEY, JSON.stringify(profile));
      } catch {
        clearSession();
        setToken(null);
        setUser(null);
      } finally {
        setIsBootstrapping(false);
      }
    };

    void bootstrap();
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isBootstrapping,
    async login(payload) {
      const response = await loginRequest(payload);
      persistSession(response.token, response.usuario);
      setToken(response.token);
      setUser(response.usuario);
    },
    async register(payload) {
      await registerRequest(payload);
      const response = await loginRequest({ email: payload.email, senha: payload.senha });
      persistSession(response.token, response.usuario);
      setToken(response.token);
      setUser(response.usuario);
    },
    async logout() {
      try {
        await logoutRequest();
      } finally {
        clearSession();
        setToken(null);
        setUser(null);
      }
    },
    async refreshUser() {
      const profile = await meRequest();
      setUser(profile);
      localStorage.setItem(USER_KEY, JSON.stringify(profile));
    },
  }), [isBootstrapping, token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
