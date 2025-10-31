import { Suspense } from 'react';

import Fallback from '@/components/fallback';

import Posts from './Posts';

export const dynamic = 'force-dynamic';

const SetupPage = async ({ searchParams }: { searchParams: Promise<{ [key: string]: string }> }) => {
  const { topic } = await searchParams;
  return (
    <>
      <Suspense fallback={<Fallback className="mt-40" />}>
        <Posts topicId={topic} />
      </Suspense>
      <div className="h-20"></div>
    </>
  );
};

export default SetupPage;
