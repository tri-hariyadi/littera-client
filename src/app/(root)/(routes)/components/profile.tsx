import Image from 'next/image';

import Button from '@/components/button';
import { IApi } from '@/lib/api/types';
import { getToken } from '@/lib/utils';

import Auth from './auth';

const Profile = async () => {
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

    data = JSON.parse(jsonPayload);
  } catch {}

  const resp = await fetch(`http://localhost:8080/api/v1/users/@${data?.username}`, {
    method: 'GET',
    credentials: 'include',
    headers: { Cookie: `access_token=${accessToken}` },
    next: { tags: ['profile'] },
    cache: 'force-cache'
  });
  const userProfile: IApi<IApi['UserProfile']>['Response'] = await resp.json();
  console.log('userProfile', userProfile);

  if (!accessToken) {
    return (
      <div className="flex flex-col">
        <h2 className="font-bold font-atkinson text-center text-3xl tracking-widest text-blue-800 dark:text-white">
          Littera
        </h2>
        <p className="my-2 text-center">A place to read, write, and deepen your understanding</p>
        <Auth />
      </div>
    );
  }

  return (
    <div>
      <div className="relative h-20 -mx-4 -mt-6">
        <Image
          src={userProfile?.data?.banner_url || '/profile_bg.png'}
          alt="bg-profile"
          fill
          className="object-cover"
        />
      </div>
      <div className="-mt-7">
        <div className="relative w-16 h-16 rounded-full overflow-hidden outline-3 outline-white border-1 border-dark-primary">
          <Image
            src={userProfile?.data?.avatar_url || '/dummy_profile.png'}
            alt="avatar-profile"
            fill
            className="object-cover"
          />
        </div>
        <h2 className="font-bold text-lg mt-3">{userProfile?.data?.name}</h2>
        <Button
          variant="text"
          className="text-xs text-neutral-600 -mt-[1px] block hover:underline hover:text-blue-800 dark:text-neutral-400"
        >
          @{userProfile?.data?.username}
        </Button>
        <h4 className="mt-3.5 text-sm text-[#6B6B6B] dark:text-neutral-300">{userProfile?.data?.short_bio}</h4>
      </div>
    </div>
  );
};

export default Profile;
