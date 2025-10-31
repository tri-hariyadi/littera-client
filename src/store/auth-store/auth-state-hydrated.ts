'use client';

import { useEffect } from 'react';

import { useAuthStore, useUserStore } from './index';

const AuthStateHydrated = ({ token }: { token: string | null | undefined }) => {
  const setAuthenticate = useAuthStore((state) => state.setAuthenticate);
  const isAuthenticate = useAuthStore((state) => state.isAuthenticate);
  const setUser = useUserStore((state) => state.setUser);

  useEffect(() => {
    if (token) {
      setAuthenticate(Boolean(token));
    }
  }, [token, setAuthenticate]);

  useEffect(() => {
    if (token) {
      setUser(token);
    }
  }, [token, setUser, isAuthenticate]);

  return null;
};

export default AuthStateHydrated;
