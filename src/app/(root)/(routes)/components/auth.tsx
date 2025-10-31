'use client';

import { useRef } from 'react';

import Button from '@/components/button';
import AuthModal from '@/components/header/auth-modal';
import Modal from '@/components/modal';
import { ModalRefObject } from '@/components/modal/types';

const Auth = () => {
  const modalRef = useRef<ModalRefObject>(null);
  return (
    <>
      <Button className="mx-auto mt-2" onClick={() => modalRef.current?.toggle(true)}>
        <h2 className="font-semibold">Start Writing</h2>
      </Button>
      <Modal ref={modalRef} className="w-full sm:min-w-lg md:max-w-xl px-6 pb-10">
        <AuthModal onClose={() => modalRef.current?.toggle(false)} />
      </Modal>
    </>
  );
};

export default Auth;
