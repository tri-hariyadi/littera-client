import EmptyState from '@/components/empty-state';
import PostCard from '@/components/post-card';
import { IApi } from '@/lib/api/types';

const Posts = async ({ topicId }: { topicId: string }) => {
  const url = topicId ? `/topic/${topicId}` : '/';

  const resp = await fetch(`http://localhost:8080/api/v1/posts/article${url}`, {
    credentials: 'include',
    cache: 'no-cache'
  });
  const articles: IApi<IApi['Article'][]>['Response'] = await resp.json();

  return (
    <div className="h-full dark:text-white space-y-6">
      {articles.data?.length ? (
        articles.data?.map((v, idx) => <PostCard key={`article-${idx}`} data={v} />)
      ) : (
        <EmptyState message="Belum ada artikel hari ini" className="mt-60" />
      )}
    </div>
  );
};

export default Posts;
