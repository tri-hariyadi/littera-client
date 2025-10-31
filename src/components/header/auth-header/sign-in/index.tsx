import { Send } from 'lucide-react';
import Image from 'next/image';

import Button from '@/components/button';
import api from '@/lib/api';

import useData from './use-data';

import InputText from '../../../input-text';

const SignIn = ({ back, close }: { back: () => void; close: () => void }) => {
  const { register, onSubmit, isLoading } = useData(close);

  return (
    <div className="flex flex-col justify-center items-center">
      <Send className="text-blue-800 w-16 h-16 mb-6" />
      <h2 className="text-2xl mb-6 mt-4">Sign in with email</h2>
      <h4 className="text-sm mb-6 max-w-sm text-center">
        Enter the email address and password associated with your account.
      </h4>
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="max-w-sm w-full">
          <InputText {...register('email')} label="Email" placeholder="Masukkan email kamu" />
          <InputText
            {...register('password')}
            label="Password"
            type="password"
            autoComplete="off"
            placeholder="Masukkan password kamu"
          />
        </div>
        <Button className="self-center -mt-4 max-w-sm" isLoading={isLoading} isBlock onClick={onSubmit}>
          Sign in
        </Button>
        <div className="flex items-center gap-4 w-full justify-center">
          <div className="h-px w-28 bg-gray-300"></div>
          <span className="text-sm text-gray-500">Another sign in options</span>
          <div className="h-px w-28 bg-gray-300"></div>
        </div>
        <button
          className="border-1 border-zinc-700 rounded-full py-2 px-4 mb-4 min-w-1/2 hover:cursor-pointer w-full max-w-sm"
          onClick={api.userRequest().loginWithGoogle}
        >
          <div className="flex items-center">
            <Image src="/google.png" width={24} height={24} alt="google icon" />
            <span className="flex-1 mr-6">Sign in with Google</span>
          </div>
        </button>
        <p className="text-sm">
          No account?{' '}
          <Button variant="text" className="underline self-center text-black dark:text-white" onClick={back}>
            Create one
          </Button>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
