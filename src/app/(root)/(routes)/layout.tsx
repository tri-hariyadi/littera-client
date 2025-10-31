import { ReactNode, Suspense } from 'react';

import { BookImage, Bookmark, CirclePlus, Dot, Newspaper } from 'lucide-react';

import Topic from '@/app/(root)/(routes)/components/topic';
import Button from '@/components/button';
import Fallback from '@/components/fallback';
import { getToken } from '@/lib/utils';

import Profile from './components/profile';

const Layout = async ({
  children
}: Readonly<{
  children: ReactNode;
}>) => {
  const accessToken = await getToken('access_token');
  let data = null;

  try {
    const base64Url = accessToken?.split('.')[1];
    const base64 = base64Url?.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64 || '')
        .split('')
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join('')
    );

    // Check expiry
    data = JSON.parse(jsonPayload);

    // if (Date.now() >= parsed.exp * 1000) return;
  } catch {}

  return (
    <div className="grid grid-cols-16 gap-6 px-4 mt-8">
      <div className="col-span-4">
        <div className="sticky top-24">
          <div className="shadow-lg px-4 py-6 rounded-xl border-1 border-neutral-200 bg-white overflow-hidden mb-4 dark:bg-dark-secondary dark:*:text-white dark:border-zinc-700">
            <Suspense fallback={<Fallback />}>
              <Profile />
            </Suspense>
          </div>
          <div className="shadow-lg px-4 py-6 rounded-xl border-1 border-neutral-200 bg-white dark:bg-dark-secondary dark:border-zinc-700">
            <ul>
              <li className="mb-4">
                <Button
                  type="link"
                  variant="text"
                  href="/saved"
                  className="flex items-center gap-2 text-black text-[16px] dark:text-white"
                >
                  <Bookmark className="w-5 h-5" />
                  <h2 className="text-sm font-semibold">Saved Item</h2>
                </Button>
              </li>
              <li className="mb-4">
                <Button
                  type="link"
                  variant="text"
                  href={`/${data?.username}`}
                  className="flex items-center gap-2 text-black text-[16px] dark:text-white"
                >
                  <Newspaper className="w-5 h-5" />
                  <h2 className="text-sm font-semibold">My Article</h2>
                </Button>
              </li>
              <li>
                <Button
                  type="link"
                  variant="text"
                  href={`/${data?.username}/posts`}
                  className="flex items-center gap-2 text-black text-[16px] dark:text-white"
                >
                  <BookImage className="w-5 h-5" />
                  <h2 className="text-sm font-semibold">My Post</h2>
                </Button>
              </li>
            </ul>
          </div>
          <div className="flex gap-2 flex-wrap mt-4">
            <Button variant="text" className="text-neutral-500 hover:underline text-sm">
              About
            </Button>
            <Dot className="w-5 h-5 text-neutral-500" />
            <Button variant="text" className="text-neutral-500 hover:underline text-sm">
              Privacy Policy
            </Button>
            <Dot className="w-5 h-5 text-neutral-500" />
            <Button variant="text" className="text-neutral-500 hover:underline text-sm">
              Privacy & Term
            </Button>
            <Dot className="w-5 h-5 text-neutral-500" />
            <Button variant="text" className="text-neutral-500 hover:underline text-sm">
              Help Center
            </Button>
          </div>
        </div>
      </div>

      <div className="col-span-8">{children}</div>

      <div className="col-span-4">
        <div className="shadow-lg px-4 py-6 rounded-xl border-1 border-neutral-200 bg-white sticky top-24 dark:bg-dark-secondary dark:*:text-white dark:border-zinc-700">
          <div className="flex gap-2 mb-3.5 items-center">
            <CirclePlus className="w-6 h-6" />
            <h2 className="font-semibold text-xl">Topic</h2>
          </div>
          <Suspense fallback={<Fallback />}>
            <Topic />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Layout;
