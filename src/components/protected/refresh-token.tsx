'use client';

import { useEffect } from 'react';

import { useRouter } from 'next/navigation';

import api from '@/lib/api';

const RefreshToken = () => {
  const router = useRouter();
  useEffect(() => {
    const refreshToken = async () => {
      await api.userRequest().refreshToken();
      router.refresh();
    };

    refreshToken();
  }, []);

  return null;
};

export default RefreshToken;
