'use client';

import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface RoleGuardProps {
  roles: Role[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirect?: string;
}

export default function RoleGuard({ roles, children, fallback = null, redirect }: RoleGuardProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user && !roles.includes(user.role) && redirect) {
      router.push(redirect);
    }
  }, [user, loading, roles, redirect, router]);

  if (loading) return null;

  if (user && roles.includes(user.role)) {
    return <>{children}</>;
  }

  return <>{fallback}</>;
}
