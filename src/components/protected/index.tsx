'use server';

import { ReactNode } from 'react';

import { getToken } from '@/lib/utils';

import RefreshToken from './refresh-token';

const ProtectedServer = async ({ children }: { children: ReactNode }) => {
  const access = await getToken('access_token');

  if (access) {
    return children;
  }

  return <RefreshToken />;
};

export default ProtectedServer;
