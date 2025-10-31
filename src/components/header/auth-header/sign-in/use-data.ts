import { useRouter } from 'next/navigation';

import api from '@/lib/api';
import useForm from '@/lib/hooks/use-form';
import { schema } from '@/lib/validator';

import { useAuthStore } from '../../../../store/auth-store';

const useData = (close: () => void) => {
  const setAuthenticate = useAuthStore((state) => state.setAuthenticate);
  const { register, handleSubmit, isLoading, setIsLoading } = useForm('login', {
    email: schema.string().email(),
    password: schema.string()
  });
  const router = useRouter();

  const onSubmit = () =>
    handleSubmit(async (values) => {
      setIsLoading(true);
      const resp = await api.userRequest().loginWithEmail(values);
      setIsLoading(false);
      if (resp.status) {
        close();
        setTimeout(() => {
          setAuthenticate(true);
          router.refresh();
        }, 300);
      }
    });

  return {
    register,
    onSubmit,
    isLoading,
    setAuthenticate
  };
};

export default useData;
