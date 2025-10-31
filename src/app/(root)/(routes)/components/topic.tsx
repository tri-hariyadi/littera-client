'use client';

import { useEffect, useState } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import Button from '@/components/button';
import api from '@/lib/api';
import { IApi } from '@/lib/api/types';
import { wrapPromise } from '@/lib/utils';

const getTopics = async () => {
  const resp = await api.topicRequest().getTopics();
  if (resp.status) {
    return resp.data;
  }
};

const Topic = () => {
  const [resource, setResource] = useState<{
    read(): Array<IApi['Topic']> | undefined;
  } | null>();

  const router = useRouter();
  const params = useSearchParams();
  const topicId = params.get('topic');

  useEffect(() => {
    const promise = wrapPromise(getTopics());
    setResource(promise);
  }, []);

  if (!resource) return null;

  const topics = resource?.read();
  if (topics?.findIndex((v) => v.id === '1') || -1 > -1) {
    topics?.unshift({ id: '1', name: 'For You' });
  }

  const onClickTopic = (id: string) => {
    if (id === '1') {
      router.push('/');
      router.refresh();
    } else {
      router.push(`/?topic=${id}`);
      router.refresh();
    }
  };

  return (
    <div className="flex gap-3 flex-wrap">
      {topics?.map((v, idx) => (
        <Button
          key={`topic-${idx}`}
          outline={v.id === '1' && topicId === null ? false : v.id !== topicId}
          className="py-1 px-3"
          onClick={() => onClickTopic(v.id)}
        >
          <h2 className="text-sm font-semibold">{v.name}</h2>
        </Button>
      ))}
    </div>
  );
};

export default Topic;
