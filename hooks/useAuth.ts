'use client';

import { useAuthStore } from '@/store/auth.store';
import { useEffect } from 'react';

export function useAuth() {
  const { user, isLoading, loadUser, clearUser } = useAuthStore();

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    clearUser,
  };
}
