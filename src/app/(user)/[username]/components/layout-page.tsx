import { ReactNode, Suspense } from 'react';

import Image from 'next/image';

import Tab from '@/app/(user)/[username]/components/Tab';
import { UserProvider } from '@/app/(user)/[username]/context';
import Button from '@/components/button';
import Fallback from '@/components/fallback';
import Show from '@/components/show';
import { getToken } from '@/lib/utils';

import EditProfile from './edit-profile';

interface LayoutPageProps {
  children: ReactNode;
  params: Promise<{ username: string }>;
}

const LayoutPage = async ({ children, params }: LayoutPageProps) => {
  const { username } = await params;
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
  const resp = await fetch(`http://localhost:8080/api/v1/users/@${username}`, {
    method: 'GET',
    credentials: 'include',
    headers: { Cookie: `access_token=${accessToken}` },
    next: { tags: ['profile'] },
    cache: 'force-cache'
  });
  const userProfile = await resp.json();
  console.log('userProfile', userProfile);

  return (
    <div className="grid grid-cols-12 gap-5 min-h-lvh">
      <div className="col-span-12 md:col-span-9 border-r-1 border-neutral-200 dark:border-zinc-700">
        <div className="w-full h-52 relative">
          <Image src="/profile_bg.png" alt="profile background" fill className="object-fill" />
        </div>

        <div className="mt-14 px-30">
          <span className="text-[42px] font-medium inline-block mb-10 dark:text-white">{userProfile.data?.name}</span>
          <Suspense fallback={<Fallback />}>
            <Tab />
          </Suspense>
          <Suspense fallback={<Fallback />}>
            <UserProvider value={userProfile.data}>
              <Suspense fallback={<Fallback />}>{children}</Suspense>
            </UserProvider>
          </Suspense>
        </div>
      </div>

      <div className="col-span-3 hidden md:block pt-14 pl-5 pr-4 dark:*:text-white">
        <div className="sticky top-28">
          <button className="rounded-full w-[88px] h-[88px] flex hover:cursor-pointer relative overflow-hidden">
            <Image
              src={userProfile.data?.avatar_url || '/dummy_profile.png'}
              alt="profile_picture"
              fill
              sizes="88px"
              className="object-fill"
            />
          </button>
          <div className="flex items-center gap-3 mt-5 mb-2">
            <h2 className="font-bold text-[16px]">{userProfile.data?.name}</h2>
            <h2 className="text-[16px] text-[#6B6B6B] font-medium">{userProfile.data?.pronouns?.join('/')}</h2>
          </div>
          <a href="#" className="text-[16px] text-[#6B6B6B] font-medium">
            {userProfile.data?.followers || 0} Follower
          </a>
          <p className="text-sm text-[#6B6B6B] mt-4">{userProfile.data?.short_bio}</p>
          <Show>
            <Show.When isTrue={username === data?.username}>
              <EditProfile userProfile={userProfile.data} />
            </Show.When>
            <Show.Else>
              <Button className="mt-4">
                <h2>Follow</h2>
              </Button>
            </Show.Else>
          </Show>
        </div>
      </div>
    </div>
  );
};

export default LayoutPage;
