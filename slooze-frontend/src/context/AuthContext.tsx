'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useQuery, useApolloClient } from '@apollo/client';
import { GET_ME } from '../graphql/queries';
import { getToken, removeToken } from '../lib/auth';
import { useRouter } from 'next/navigation';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  hasRole: (roles: Role[]) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAuthenticated: false,
  hasRole: () => false,
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const client = useApolloClient();
  const [user, setUser] = useState<User | null>(null);
  const token = getToken();

  const { data, loading, error } = useQuery(GET_ME, {
    skip: !token,
    fetchPolicy: 'network-only',
  });

  useEffect(() => {
    if (data?.me) {
      setUser(data.me);
    } else if (error) {
      removeToken();
      setUser(null);
    }
  }, [data, error]);

  const logout = () => {
    removeToken();
    client.clearStore();
    setUser(null);
    router.push('/login');
  };

  const hasRole = (roles: Role[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading: loading && !!token,
      isAuthenticated: !!user,
      hasRole,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
