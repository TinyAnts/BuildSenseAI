import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: number;
  username: string;
  email: string;
  subscriptionTier: 'free' | 'pro' | 'enterprise';
  validationsUsed: number;
  validationsLimit: number;
  subscriptionStartDate?: string;
  subscriptionEndDate?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (username: string, email: string, password: string) => Promise<boolean>;
  isAuthenticated: boolean;
  canAccessPage: (page: string) => boolean;
  canValidateIdea: () => boolean;
  remainingValidations: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for existing session with server
    const checkSession = async () => {
      try {
        console.log('Checking session...');
        const response = await fetch('/api/auth/me', {
          credentials: 'include',
        });
        
        console.log('Session check response:', response.status, response.ok);
        
        if (response.ok) {
          const userData = await response.json();
          console.log('Session valid, user:', userData);
          setUser(userData);
          setIsAuthenticated(true);
          localStorage.setItem('user', JSON.stringify(userData));
        } else {
          console.log('Session invalid, clearing data');
          // Clear any stale local storage
          localStorage.removeItem('user');
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Session check error:', error);
        // If session check fails, clear local storage
        localStorage.removeItem('user');
        setUser(null);
        setIsAuthenticated(false);
      }
    };
    
    checkSession();
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      console.log('Attempting login for:', username);
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
        credentials: 'include', // Include cookies for session management
      });

      console.log('Login response:', response.status, response.ok);

      if (response.ok) {
        const userData = await response.json();
        console.log('Login successful, user:', userData);
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Wait a bit for session to be established, then verify
        setTimeout(async () => {
          try {
            const verifyResponse = await fetch('/api/auth/me', {
              credentials: 'include',
            });
            console.log('Session verification after login:', verifyResponse.status, verifyResponse.ok);
            if (!verifyResponse.ok) {
              console.warn('Session not established properly after login');
            }
          } catch (err) {
            console.error('Session verification error:', err);
          }
        }, 100);
        
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const signup = async (username: string, email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password }),
        credentials: 'include', // Include cookies for session management
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  const canAccessPage = (page: string): boolean => {
    // Free tier only gets the main dashboard page
    if (!user || user.subscriptionTier === 'free') {
      return page === 'dashboard';
    }
    
    // Pro and Enterprise get access to all pages
    return true;
  };

  const canValidateIdea = (): boolean => {
    if (!user) return false;
    
    if (user.subscriptionTier === 'free') return false;
    if (user.subscriptionTier === 'enterprise') return true;
    
    // Pro tier check
    return user.validationsUsed < user.validationsLimit;
  };

  const remainingValidations = user ? Math.max(0, user.validationsLimit - user.validationsUsed) : 0;

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      signup,
      isAuthenticated,
      canAccessPage,
      canValidateIdea,
      remainingValidations
    }}>
      {children}
    </AuthContext.Provider>
  );
}