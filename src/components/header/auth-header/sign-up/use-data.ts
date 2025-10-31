import { useRouter } from 'next/navigation';

import api from '@/lib/api';
import { IApi } from '@/lib/api/types';
import useForm from '@/lib/hooks/use-form';
import { schema } from '@/lib/validator';

import { useAuthStore } from '../../../../store/auth-store';

const useData = (close: () => void) => {
  const setAuthenticate = useAuthStore((state) => state.setAuthenticate);
  const { register, handleSubmit, setIsLoading, isLoading } = useForm('register', {
    email: schema.string().email(),
    password: schema.string().min(8)
  });
  const router = useRouter();

  const onSubmit = () =>
    handleSubmit(async (value: IApi['LoginRequest']) => {
      setIsLoading(true);
      const resp = await api.userRequest().registerWithEmail(value);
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
    isLoading,
    onSubmit
  };
};

export default useData;
