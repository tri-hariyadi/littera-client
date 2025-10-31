import { Children, isValidElement, ReactNode } from 'react';

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const sprintf = (template: string, ...args: Any[]): string => {
  let argIndex = 0;
  return template.replace(/%v/g, () => {
    const value = args[argIndex++];
    return value !== undefined ? String(value) : '';
  });
};

export const titleCase = (text: string): string => {
  return text.replace(/\b\w+\b/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
};

export const getToken = async (key: string) => {
  if (typeof window === 'undefined') {
    return import('next/headers').then(async ({ cookies }) => {
      const c = await cookies();
      return c.has(key) ? c.get(key)?.value || null : null;
    });
  } else {
    console.log('ERROR GETTOKEN');
  }
  return null;
};

export const hideWord = (word: string) => {
  const arrWord = word.split('');
  return arrWord
    .map((v, idx) => {
      if (idx > 2) return '●';
      return v;
    })
    .join('');
};

export const isClientSide = () => {
  return typeof window !== 'undefined';
};

export const wrapPromise = <T>(promise: Promise<T>) => {
  let status = 'pending';
  let result: T;
  const suspender = promise.then(
    (res) => {
      status = 'success';
      result = res;
    },
    (err) => {
      status = 'error';
      result = err;
    }
  );

  return {
    read(): T {
      if (status === 'pending') {
        throw suspender;
      } else if (status === 'error') {
        throw result;
      } else {
        return result;
      }
    }
  };
};

export const formatCustomDate = (input: string): string => {
  const date = new Date(input);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 1) return 'baru saja';
  if (diffMinutes < 60) return `${diffMinutes} menit`;
  if (diffHours < 24) return `${diffHours} jam`;
  if (diffDays < 7) return `${diffDays} hari`;

  const day = date.getDate();
  const month = date.toLocaleString('id-ID', { month: 'long' });
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
};

export const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  const tanggal = date.getDate();
  const bulan = date.toLocaleString('id-ID', { month: 'long' });
  const tahun = date.getFullYear();
  return `${tanggal} ${bulan}, ${tahun}`;
};

export const getChildByType = (children: ReactNode, component: Any) => {
  const childArray = Children.toArray(children);
  return childArray.find((child: Any) => isValidElement(child) && child.type === component);
};
