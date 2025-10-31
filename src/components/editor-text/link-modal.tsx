'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

import { createPortal } from 'react-dom';

import useHasMounted from '@/lib/hooks/use-has-mounted';
import { cn } from '@/lib/utils';

import { ILinkModalRef, LinkModalProps } from './types';

const LinkModal = forwardRef<ILinkModalRef, LinkModalProps>(
  ({ children, quill, editorRef, trigger, className }, ref) => {
    const linkRef = useRef<HTMLDivElement>(null);
    const [wrapperRef, setWrapperRef] = useState<HTMLDivElement | null>(null);

    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [show, setShow] = useState(false);
    let translate = 'origin-top';

    const calcPosition = () => {
      const sel = quill?.getSelection();
      if (!linkRef.current || !quill || !sel) return;

      const bounds = quill.getBounds(sel);
      const editorEl = editorRef.current?.getBoundingClientRect();
      const menuWidth = linkRef.current.offsetWidth;
      const menuHeight = linkRef.current.offsetHeight;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      if (!bounds || !editorEl) return;

      let left = editorEl.left + bounds.left;

      if (left + menuWidth > 1280) {
        const gap = (viewportWidth - 1280) / 2;
        left = viewportWidth - gap - menuWidth - 8;
      }

      if (left + menuWidth > viewportWidth) {
        left = viewportWidth - menuWidth - 8;
      }

      if (left < 8) left = 8;

      let top = editorEl.top + bounds.top + bounds.height + 8;
      const spaceBelow = viewportHeight - (bounds.top + bounds.height);
      const spaceAbove = bounds.top + bounds.height;

      if (spaceBelow < menuHeight && spaceAbove > menuHeight) {
        top = bounds.top + bounds.height - menuHeight - 8;
        translate = 'origin-bottom';
      }

      setPosition({ top, left });
    };

    const handleFocusIn = () => {
      const range = quill?.getSelection();
      const format = quill?.getFormat(range?.index, range?.length);
      if (range && range?.length > 0 && format?.link) {
        return;
      }
      setShow(true);
    };

    const handleFocusOut = (e: FocusEvent) => {
      if (!linkRef.current?.contains(e.relatedTarget as Node)) {
        setShow(false);
      }
    };

    useEffect(() => {
      calcPosition();
      window.addEventListener('resize', calcPosition);
      window.addEventListener('scroll', calcPosition);
      wrapperRef?.addEventListener('focusin', handleFocusIn);
      linkRef.current?.addEventListener('focusout', handleFocusOut);
      return () => {
        window.removeEventListener('resize', calcPosition);
        window.removeEventListener('scroll', calcPosition);
        wrapperRef?.removeEventListener('focusin', handleFocusIn);
        linkRef.current?.removeEventListener('focusout', handleFocusOut);
      };
    }, [linkRef, show, editorRef, wrapperRef]);

    useImperativeHandle(ref, () => ({
      toggle(value) {
        setShow(value);
      }
    }));

    const isMounted = useHasMounted();
    if (!isMounted) return null;

    return (
      <div ref={(ref) => setWrapperRef(ref)}>
        {trigger}
        {createPortal(
          <div
            ref={linkRef}
            style={{ top: position.top, left: position.left }}
            className={cn(
              `overflow-x-hidden overflow-y-auto fixed flex flex-col p-6 bg-white rounded-lg border-[1px] border-neutral-200 shadow-md opacity-0 invisible translate-y-6  appearance-none z-50 md:min-w-96 dark:bg-dark-secondary dark:border-zinc-700 dark:*:text-white`,
              className,
              translate,
              show ? 'opacity-100 visible translate-y-0 transition duration-300' : ''
            )}
          >
            {show ? children : null}
          </div>,
          document.body
        )}
      </div>
    );
  }
);

LinkModal.displayName = 'LinkModal';

export default LinkModal;
