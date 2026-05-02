'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useQuery, useApolloClient } from '@apollo/client';
import { GET_ME } from '../lib/queries';
import { getToken, removeToken } from '../lib/auth';
import { useRouter } from 'next/navigation';

type User = {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'MEMBER';
  country: 'INDIA' | 'AMERICA';
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true, logout: () => {} });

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

  return (
    <AuthContext.Provider value={{ user, loading: loading && !!token, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
