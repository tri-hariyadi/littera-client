'use client';

import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

import { X } from 'lucide-react';
import { createPortal } from 'react-dom';

import Show from '@/components/show';
import useHasMounted from '@/lib/hooks/use-has-mounted';
import { cn } from '@/lib/utils';

import { ModalProps, ModalRefObject, OverlayModalProps } from './types';

const Overlay = ({ isOpen, setIsOpen }: OverlayModalProps) => {
  return (
    <button
      onClick={() => setIsOpen(false)}
      className={cn(
        'fixed inset-0 bg-overlay opacity-0 invisible transition duration-300 z-50',
        isOpen ? 'opacity-100 visible' : ''
      )}
    ></button>
  );
};

const Modal = forwardRef<ModalRefObject, ModalProps>(({ children, className, title, showCloseBtn = true }, ref) => {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);
  const [render, setRender] = useState(false);
  const isMounted = useHasMounted();

  useImperativeHandle(
    ref,
    () => ({
      toggle(value) {
        setIsOpen(value);
        if (value) setRender(true);
      }
    }),
    []
  );

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isOpen) {
      timeout = setTimeout(() => {
        setRender(false);
      }, 300);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [isOpen]);

  if (!isMounted || !render) return null;

  return (
    <>
      {createPortal(<Overlay isOpen={isOpen} setIsOpen={setIsOpen} />, document.body)}
      {createPortal(
        <div
          className={cn(
            'fixed bg-white top-1/2 left-1/2 rounded-xl p-4 -translate-y-1/2 -translate-x-1/2 z-50 w-full sm:max-w-fit dark:bg-dark-primary dark:*:text-white',
            isOpen ? 'animate-modal-open' : 'animate-modal-close'
          )}
        >
          <div className={cn('flex px-4 py-4', title ? '' : 'justify-end')}>
            <Show.When isTrue={title}>
              <h2 className="flex-1">Modal Title</h2>
            </Show.When>
            <Show.When isTrue={showCloseBtn}>
              <button className="hover:cursor-pointer" onClick={() => setIsOpen(false)}>
                <X className="w-6 h-6 text-neutral-400" />
              </button>
            </Show.When>
          </div>
          <div className={className}>{children}</div>
        </div>,
        document.body
      )}
    </>
  );
});

Modal.displayName = 'Modal';

export default Modal;
