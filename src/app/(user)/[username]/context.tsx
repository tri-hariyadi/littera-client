'use client';

import { createContext, ReactNode, useContext } from 'react';

import { IApi } from '@/lib/api/types';

const UserContext = createContext<IApi['UserProfile'] | null | undefined>(null);
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ value, children }: { value: IApi['UserProfile'] | undefined; children: ReactNode }) => {
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
