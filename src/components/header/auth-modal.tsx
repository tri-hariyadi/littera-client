import { useState } from 'react';

import { Mail } from 'lucide-react';
import Image from 'next/image';

import Button from '@/components/button';
import api from '@/lib/api';

import SignIn from './auth-header/sign-in';
import SignUp from './auth-header/sign-up';

const AuthModal = ({ onClose }: { onClose: () => void }) => {
  const [showSignUpForm, setShowSignUpForm] = useState(false);
  const [loginForm, setLoginForm] = useState(false);

  if (showSignUpForm) {
    return (
      <SignUp
        back={() => setShowSignUpForm(false)}
        close={onClose}
        toSignIn={() => {
          setLoginForm(true);
          setShowSignUpForm(false);
        }}
      />
    );
  }

  if (loginForm) {
    return <SignIn back={() => setLoginForm(false)} close={onClose} />;
  }

  return (
    <div className="flex flex-col justify-center items-center">
      <h2 className="text-2xl mb-10 mt-4 font-semibold tracking-wider">Join Littera</h2>
      <button
        className="border-1 border-zinc-700 rounded-full py-2 px-4 mb-4 min-w-1/2 hover:cursor-pointer"
        onClick={api.userRequest().loginWithGoogle}
      >
        <div className="flex items-center">
          <Image src="/google.png" width={24} height={24} alt="google icon" />
          <span className="flex-1 mr-6">Sign up with Google</span>
        </div>
      </button>
      <button
        className="border-1 border-zinc-700 rounded-full py-2 px-4 mb-3 min-w-1/2 hover:cursor-pointer"
        onClick={() => setShowSignUpForm(true)}
      >
        <div className="flex items-center">
          <Mail className="w-6 h-6 text-neutral-700 dark:text-white" />
          <span className="flex-1 mr-6">Sign up with Email</span>
        </div>
      </button>
      <p className="text-sm mt-6">
        Already have an account?{' '}
        <Button
          variant="text"
          className="underline text-dark-primary dark:text-white"
          onClick={() => setLoginForm(true)}
        >
          Sign in
        </Button>
      </p>
      <p className="text-center text-sm mt-10">
        Click “Sign up” to agree to Littera’s Terms of Service and acknowledge that Littera’s Privacy Policy applies to
        you.
      </p>
    </div>
  );
};

export default AuthModal;
