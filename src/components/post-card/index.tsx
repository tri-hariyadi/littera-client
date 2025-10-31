import { BookmarkPlus, Dot, MessageCircle, ThumbsUp } from 'lucide-react';
import Image from 'next/image';

import Button from '@/components/button';
import { IApi } from '@/lib/api/types';
import { formatCustomDate, formatDate } from '@/lib/utils';

interface PostCardProps {
  data: IApi['Article'];
  showProfile?: boolean;
  isLandscape?: boolean;
}

const PostCard = ({ data, showProfile = true, isLandscape = false }: PostCardProps) => {
  if (isLandscape) {
    return (
      <div className="shadow-lg px-6 py-6 rounded-xl border-1 border-neutral-200 bg-white flex gap-6 justify-between dark:bg-dark-secondary dark:border-zinc-700">
        <div className="flex-1">
          <h2 className="font-bold text-[23px]">{data.title}</h2>
          <h4 className="mt-2 mb-2">
            {data.description}.{' '}
            <span>
              <Button
                variant="text"
                type="link"
                href={`/posts/${data.id}`}
                className="text-blue-800 hover:underline dark:text-blue-500"
              >
                (read more)
              </Button>
            </span>
          </h4>

          <div className="flex justify-between items-center mt-4">
            <span className="inline text-[#6B6B6B]">{formatDate(data.created_at)}</span>
            <div className="flex gap-4">
              <Button variant="text" className="text-[#6B6B6B] flex items-center gap-1 dark:text-white">
                <ThumbsUp className="w-5 h-5" />
                <span className="mt-1">20</span>
              </Button>
              <Button variant="text" className="text-[#6B6B6B] flex items-center gap-1 dark:text-white">
                <MessageCircle className="w-5 h-5" />
                <span className="mt-1">20</span>
              </Button>
              <Button variant="text" className="text-[#6B6B6B] flex items-center gap-1 dark:text-white">
                <BookmarkPlus className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="relative w-[250px] aspect-[16/9] overflow-hidden rounded-lg -my-3 -mr-3">
          <Image src={data.banner_article} alt="banner-article" fill className="object-cover" />
        </div>
      </div>
    );
  }

  return (
    <div className="shadow-lg px-4 py-6 rounded-xl border-1 border-neutral-200 bg-white dark:bg-dark-secondary dark:border-zinc-700">
      {showProfile && (
        <div className="flex gap-3.5 items-center mb-4">
          <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden">
            <Image
              src={data.avatar_url || '/dummy_profile.png'}
              alt="profile_picture"
              fill
              sizes="50px"
              className="object-cover"
            />
          </div>
          <div>
            <div className="flex items-center">
              <h2 className="font-medium text-[16px]">{data.username}</h2>
              <Dot className="h-4 w-4" /> <span className="text-[12px]">{formatCustomDate(data.created_at)}</span>
            </div>
            <Button variant="text" className="text-blue-800 hover:underline dark:text-blue-500">
              follow
            </Button>
          </div>
        </div>
      )}

      <h2 className="font-bold text-[23px]">{data.title}</h2>
      <h4 className="mt-2 mb-2">
        {data.description}.{' '}
        <span>
          <Button
            variant="text"
            type="link"
            href={`/posts/${data.id}`}
            className="text-blue-800 hover:underline dark:text-blue-500"
          >
            (read more)
          </Button>
        </span>
      </h4>
      <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg">
        <Image src={data.banner_article} alt="banner-article" fill className="object-cover" />
      </div>

      <div className="flex justify-between items-center mt-4">
        <span className="inline md:hidden">{formatDate(data.created_at)}</span>
        <div className="flex gap-4">
          <Button variant="text" className="text-zinc-600 flex items-center gap-1 dark:text-white">
            <ThumbsUp className="w-5 h-5 -mt-1" />
            20
          </Button>
          <Button variant="text" className="text-zinc-600 flex items-center gap-1 dark:text-white">
            <MessageCircle className="w-5 h-5 -mt-1" />
            20
          </Button>
          <Button variant="text" className="text-zinc-600 flex items-center gap-1 dark:text-white">
            <BookmarkPlus className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
