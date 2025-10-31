import { ReactNode, Suspense } from 'react';

import LoadingScreen from '@/components/loading-screen';
import Protected from '@/components/protected';

import LayoutPage from './components/layout-page';

interface UserLayoutProps {
  children: ReactNode;
  params: Promise<{ username: string }>;
}

const UserLayout = async ({ children, params }: UserLayoutProps) => {
  return (
    <Protected>
      <Suspense fallback={<LoadingScreen />}>
        <LayoutPage params={params}>{children}</LayoutPage>
      </Suspense>
    </Protected>
  );
};

export default UserLayout;
