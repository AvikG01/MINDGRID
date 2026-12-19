import { ReactNode, createContext, useContext, useEffect, useState, useCallback } from 'react';
import { SignupUser, checkAuthStatus, loginUser, logoutUser } from "../helpers/api-communicator";

export type User = {
  name: string;
  email: string;
};

export type UserAuth = {
  isLoggedIn: boolean;
  isLoading: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
};

const AuthContext = createContext<UserAuth | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Synchronize and verify signed cookie session on mount
  const refreshAuth = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await checkAuthStatus();
      if (data && data.email && data.name) {
        setUser({ email: data.email, name: data.name });
        setIsLoggedIn(true);
      } else {
        setUser(null);
        setIsLoggedIn(false);
      }
    } catch (error) {
      setUser(null);
      setIsLoggedIn(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  // Secure credential authentication
  const login = async (email: string, password: string) => {
    const data = await loginUser(email, password);
    if (data && data.email && data.name) {
      setUser({ email: data.email, name: data.name });
      setIsLoggedIn(true);
    }
  };

  // Secure operator registration
  const signup = async (name: string, email: string, password: string) => {
    const data = await SignupUser(name, email, password);
    if (data && data.email && data.name) {
      setUser({ email: data.email, name: data.name });
      setIsLoggedIn(true);
    }
  };

  // Unified, secure logout: server cookie drop + client state purge
  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      // Unconditionally flush client state regardless of server response
      setUser(null);
      setIsLoggedIn(false);
    }
  };

  const value = {
    user,
    isLoggedIn,
    isLoading,
    login,
    signup,
    logout,
    refreshAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
