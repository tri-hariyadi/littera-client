'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

const Tabs = () => {
  const pathname = usePathname();
  const username = pathname.split('/')[1];
  const tabs = [
    { label: 'Article', href: `/${username}` },
    { label: 'Post', href: `/${username}/posts` },
    { label: 'About', href: `/${username}/about` }
  ];

  return (
    <div className="flex relative border-b-1 border-neutral-300 dark:border-zinc-700 mb-8">
      {tabs.map((tab, idx) => (
        <div
          key={`tab-${idx}`}
          className={cn(
            'py-3 mr-8 transition duration-300 relative top-[1px]',
            pathname === tab.href ? 'border-b-2 border-[#242424] dark:border-white' : ''
          )}
        >
          <Link
            href={tab.href}
            className={cn(
              'min-w-max text-[16px] transition duration-300 text-[#6B6B6B] hover:text-dark-primary',
              pathname === tab.href ? 'text-blue-800 hover:text-blue-800' : ''
            )}
          >
            {tab.label}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Tabs;
