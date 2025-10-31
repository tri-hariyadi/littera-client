import { Send } from 'lucide-react';

import Button from '@/components/button';

import { SignUpProps } from './types';
import useData from './use-data';

import InputText from '../../../input-text';

const SignUp = ({ back, toSignIn, close }: SignUpProps) => {
  const { register, onSubmit, isLoading } = useData(close);

  return (
    <div className="flex flex-col justify-center items-center">
      <Send className="text-blue-800 w-16 h-16 mb-6" />
      <h2 className="text-2xl mb-6 mt-4">Sign up with email</h2>
      <h4 className="text-sm mb-6">Enter your email address to create an account.</h4>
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
          Create Account
        </Button>
        <Button variant="text" className="underline self-center text-black dark:text-white" onClick={back}>
          Back to sign up options
        </Button>
        <p className="text-sm">
          Already have an account?{' '}
          <Button variant="text" className="underline text-dark-primary dark:text-white" onClick={toSignIn}>
            Sign in
          </Button>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
