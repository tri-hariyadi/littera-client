import Image from 'next/image';

import { cn } from '@/lib/utils';

const EmptyState = ({ message, className }: { message: string; className?: string }) => {
  return (
    <div className={cn('flex flex-col justify-center items-center', className)}>
      <div className="relative w-[300px] h-[240px]">
        <Image src="/not-found.png" alt="bg-profile" fill className="object-cover" />
      </div>
      <h2 className="text-[18px] text-zinc-600 dark:text-white mt-[37px]">{message}</h2>
    </div>
  );
};

export default EmptyState;
