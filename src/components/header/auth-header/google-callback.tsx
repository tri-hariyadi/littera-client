'use client';

import { useEffect } from 'react';

import { redirect, RedirectType, useRouter, useSearchParams } from 'next/navigation';

import LoadingScreen from '@/components/loading-screen';
import api from '@/lib/api';
import { useAuthStore, useUserStore } from '@/store/auth-store';

const GoogleCallback = () => {
  const searchParams = useSearchParams();
  const setAuthenticate = useAuthStore((state) => state.setAuthenticate);
  const setUser = useUserStore((state) => state.setUser);
  const router = useRouter();

  const callback = async () => {
    const code = searchParams.get('code');

    if (code) {
      const resp = await api.userRequest().authGoogle(code);
      if (resp.status) {
        const data = await api.userRequest().getToken();
        setUser(data.token);
        setAuthenticate(true);
      }

      router.refresh();
      redirect('/', RedirectType.replace);
    }
  };

  useEffect(() => {
    callback();
  }, []);

  return (
    <div className="fixed inset-0 bg-white dark:bg-dark-primary z-50 flex justify-center items-center">
      <LoadingScreen />
    </div>
  );
};

export default GoogleCallback;
