import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { login, register, getMe, claimBonus as claimBonusApi, type LoginCredentials, type RegisterCredentials, type UserProfile } from '../services/api';

interface AuthContextValue {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (credentials: RegisterCredentials) => Promise<boolean>;
  claimBonus: () => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      fetchUser(storedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async (authToken: string) => {
    try {
      const userData = await getMe(authToken);
      setUser(userData);
    } catch {
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (credentials: LoginCredentials) => {
    try {
      setError(null);
      const response = await login(credentials);
      localStorage.setItem('token', response.access_token);
      setToken(response.access_token);
      await fetchUser(response.access_token);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      return false;
    }
  };

  const handleRegister = async (credentials: RegisterCredentials) => {
    try {
      setError(null);
      const response = await register(credentials);
      localStorage.setItem('token', response.access_token);
      setToken(response.access_token);
      await fetchUser(response.access_token);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
      return false;
    }
  };

  const handleClaimBonus = async () => {
    if (!token) return false;
    try {
      setError(null);
      await claimBonusApi(token);
      setUser((prev) => (prev ? { ...prev, bonus_claimed: true } : prev));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de réclamer le bonus');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        login: handleLogin,
        register: handleRegister,
        claimBonus: handleClaimBonus,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
