'use client';

import { MoonStar, SunMedium } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { toggleTheme } from '@/lib/color-schema';

const ThemeToggled = () => {
  const router = useRouter();

  const toggle = () => {
    toggleTheme();
    router.refresh();
  };

  return (
    <button
      className="border-[1px] border-neutral-200 rounded-full h-full p-2 hover:cursor-pointer hover:border-transparent hover:bg-dark-secondary hover:*:text-yellow-300 dark:border-zinc-800 dark:bg-dark-secondary dark:hover:bg-zinc-800"
      onClick={toggle}
    >
      <MoonStar className="w-6 h-6 color text-zinc-600 block dark:hidden" />
      <SunMedium className="w-6 h-6 color text-yellow-500 hidden dark:block" />
    </button>
  );
};

export default ThemeToggled;
