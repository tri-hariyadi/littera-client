import { BookmarkPlus, MessageCircle, Share, ThumbsUp } from 'lucide-react';
import Image from 'next/image';

import Button from '@/components/button';
import { IApi } from '@/lib/api/types';
import { formatDate } from '@/lib/utils';

interface PostDetailProps {
  params: Promise<{ id: string }>;
}

const PostDetail = async ({ params }: PostDetailProps) => {
  const { id } = await params;
  const resp = await fetch(`http://localhost:8080/api/v1/posts/article/${id}`, {
    credentials: 'include',
    cache: 'no-cache'
  });
  const response: IApi<IApi['Article']>['Response'] = await resp.json();
  const article: IApi['Article'] | undefined = response.data;

  return (
    <div className="grid grid-cols-16 gap-8 px-52 mt-8">
      <div className="col-span-4">
        <div className="sticky top-20">
          <h2 className="text-xs font-semibold mb-2 dark:text-white">About Author</h2>
          <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden">
            <Image
              src={article?.avatar_url || '/dummy_profile.png'}
              alt="photo_username"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <h2 className="text-xs text-black font-semibold mt-3 dark:text-white">{article?.name}</h2>
          <p className="text-xs text-[#6B6B6B] mt-2 dark:text-zinc-400">{article?.short_bio}</p>
          <Button variant="text" className="text-green-700 mt-4 hover:underline">
            Follow Author
          </Button>
        </div>
      </div>

      <div className="col-span-12">
        <h2 className="text-[40px] text-black font-bold dark:text-white">{article?.title}</h2>
        <h3 className="text-[#6B6B6B] text-[18px] my-4 dark:text-zinc-400">{article?.description}</h3>

        <div className="flex items-center gap-3.5 mb-4">
          <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden">
            <Image
              src={article?.avatar_url || '/dummy_profile.png'}
              alt="photo_username"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <h2 className="text-sm font-medium dark:text-white">{article?.username}</h2>
          <Button outline>Follow</Button>
          <span className="text-sm font-medium text-[#6B6B6B] dark:text-zinc-400">
            {formatDate(article?.created_at || '')}
          </span>
        </div>

        <div className="flex justify-between border-t-1 border-b-1 border-neutral-300 py-3.5 mb-9">
          <div className="flex gap-4">
            <Button variant="text" className="text-zinc-600 flex items-center gap-1 dark:text-white">
              <ThumbsUp className="w-5 h-5 -mt-1" />
              20
            </Button>
            <Button variant="text" className="text-zinc-600 flex items-center gap-1 dark:text-white">
              <MessageCircle className="w-5 h-5 -mt-1" />
              20
            </Button>
          </div>
          <div className="flex gap-4">
            <Button variant="text" className="text-zinc-600 flex items-center gap-1 dark:text-white">
              <BookmarkPlus className="w-5 h-5" />
            </Button>
            <Button variant="text" className="text-zinc-600 flex items-center gap-1 dark:text-white">
              <Share className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div
          dangerouslySetInnerHTML={{ __html: JSON.parse(article?.content || '{html: "<div/>"}').html }}
          className="dark:text-white mb-96"
        />
      </div>
    </div>
  );
};

export default PostDetail;
