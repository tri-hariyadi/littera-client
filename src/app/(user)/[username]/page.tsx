import EmptyState from '@/components/empty-state';
import PostCard from '@/components/post-card';
import { IApi } from '@/lib/api/types';
import { getToken } from '@/lib/utils';

interface Props {
  params: Promise<{
    username: string;
  }>;
}

const Profile = async ({ params }: Props) => {
  const { username } = await params;
  const accessToken = await getToken('access_token');

  const resp = await fetch(`http://localhost:8080/api/v1/posts/article/user/${username}`, {
    method: 'GET',
    credentials: 'include',
    headers: { Cookie: `access_token=${accessToken}` },
    cache: 'no-cache'
  });
  const response: IApi<IApi['Article'][]>['Response'] = await resp.json();
  const userArticle: Array<IApi['Article']> | undefined = response.data;

  return (
    <div className="h-full dark:text-white space-y-6">
      {userArticle?.length ? (
        userArticle.map((v, idx) => <PostCard key={`article-${idx}`} data={v} showProfile={false} isLandscape />)
      ) : (
        <EmptyState message="Belum ada artikel hari ini" className="mt-60" />
      )}
    </div>
  );
};

export default Profile;
