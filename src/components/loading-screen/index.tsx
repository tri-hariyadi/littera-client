'use client';

import { useEffect, useRef, useState } from 'react';

import useHasMounted from '@/lib/hooks/use-has-mounted';
import { cn } from '@/lib/utils';

const delay = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 200);
  });

const LoadingScreen = ({ className }: { className?: string }) => {
  const j = useRef(0);
  const i = useRef(0);
  const word = 'Littera';
  const [currentWord, setCurrentWord] = useState('');
  const isMounted = useHasMounted();

  const timer = useRef<NodeJS.Timeout>(null);
  const isDeleting = useRef(false);

  const type = async () => {
    if (isDeleting.current) {
      const span = document.querySelector(`.letter-${i.current}`);
      span?.classList.add('animate-fade-out-left');
      i.current++;
      j.current--;
      if (j.current === 0) {
        await delay();
        setCurrentWord('');
        i.current = 0;
        isDeleting.current = false;
      }
      timer.current = setTimeout(type, 100);
    } else {
      const nextChar = word[j.current];
      setCurrentWord((v) => v + nextChar);
      j.current++;
      if (j.current === word.length) {
        isDeleting.current = true;
      }
      timer.current = setTimeout(type, 160);
    }
  };

  useEffect(() => {
    type();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!isMounted) {
    return (
      <div className={cn('absolute inset-0 bg-white dark:bg-dark-primary flex justify-center items-center', className)}>
        <div className="flex flex-col justify-center items-center min-h-full">
          <div className="max-w-fit">
            <span className="animate-typing text-5xl font-bold font-atkinson tracking-[0.18em] pr-[2px] text-blue-800 overflow-hidden whitespace-nowrap block border-r-4 border-r-dark-primary dark:text-white dark:border-r-white">
              Littera
            </span>
          </div>
          <span className="mt-4 text-[#6B6B6B] dark:text-white text-[16px]">
            Tunggu sebentar halaman anda sedang dimuat.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('absolute inset-0 bg-white dark:bg-dark-primary flex justify-center items-center', className)}>
      <div className="flex flex-col justify-center items-center min-h-full">
        <div className="flex gap-1 max-w-fit overflow-x-hidden">
          <div
            className={`text-5xl font-bold font-atkinson tracking-[0.18em] text-blue-800 dark:text-white max-w-fit min-h-12 overflow-hidden whitespace-nowrap`}
          >
            {currentWord.split('').map((v, idx) => (
              <span key={`w-${idx}`} className={`inline-block letter-${idx}`}>
                {v}
              </span>
            ))}
          </div>
          <div className="flex flex-col w-1 bg-gray-800 animate-blink dark:bg-white"></div>
        </div>
        <span className="mt-4 text-[#6B6B6B] dark:text-white text-[16px]">
          Tunggu sebentar halaman anda sedang dimuat.
        </span>
      </div>
    </div>
  );
};

export default LoadingScreen;
