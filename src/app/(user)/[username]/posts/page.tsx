import EmptyState from '@/components/empty-state';

const Posts = async () => {
  return (
    <div>
      <EmptyState message="Belum ada post yang ditulis" className="mt-40" />
    </div>
  );
};

export default Posts;
