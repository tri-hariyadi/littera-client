'use client';

import { forwardRef, isValidElement, ReactNode, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import { IPopoverCustomPosition, IPopoverProps, IPopoverRef } from './types';

const Popover = forwardRef<IPopoverRef, IPopoverProps>(
  ({ children, content, className, placement = 'bottom', showOnClick }, ref) => {
    const [open, setOpen] = useState(false);
    const inTimeoutRef = useRef<number>(0);
    const outTimeoutRef = useRef<number>(0);
    const popoverRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ left: 0, top: 0 });
    const [customPosition, setCustomPosition] = useState<IPopoverCustomPosition | null>(null);
    const [popoverContent, setPopoverContent] = useState<ReactNode | string>(content);
    const [actualPlacement, setActualPlacement] = useState<'top' | 'bottom' | 'left' | 'right'>(placement);

    const handleMouseEnter = () => {
      clearTimeout(outTimeoutRef.current);
      inTimeoutRef.current = window.setTimeout(() => setOpen(true), 150);
    };

    const handleMouseLeave = () => {
      clearTimeout(inTimeoutRef.current);
      outTimeoutRef.current = window.setTimeout(() => setOpen(false), 150);
    };

    useLayoutEffect(() => {
      if (open && popoverRef.current && triggerRef.current) {
        const triggerRect = customPosition ? customPosition : triggerRef.current.getBoundingClientRect();
        const popoverRect = popoverRef.current.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        let finalPlacement = placement;
        let top = 0;
        let left = 0;

        // Cek muat atau tidak di primary placement
        const fitsTop = triggerRect.top >= popoverRect.height + 8;
        const fitsBottom = viewportHeight - triggerRect.bottom >= popoverRect.height + 8;
        const fitsLeft = triggerRect.left >= popoverRect.width + 8;
        const fitsRight = viewportWidth - triggerRect.right >= popoverRect.width + 8;

        // Tentukan fallback kalau nggak muat
        if (placement === 'top' && !fitsTop && fitsBottom) {
          finalPlacement = 'bottom';
        } else if (placement === 'bottom' && !fitsBottom && fitsTop) {
          finalPlacement = 'top';
        } else if (placement === 'left' && !fitsLeft && fitsRight) {
          finalPlacement = 'right';
        } else if (placement === 'right' && !fitsRight && fitsLeft) {
          finalPlacement = 'left';
        }

        // Hitung posisi final
        if (finalPlacement === 'top') {
          top = triggerRect.top - popoverRect.height - 8;
          left = triggerRect.left + triggerRect.width / 2 - popoverRect.width / 2;
        } else if (finalPlacement === 'bottom') {
          top = triggerRect.bottom + 8;
          left = triggerRect.left + triggerRect.width / 2 - popoverRect.width / 2;
        } else if (finalPlacement === 'left') {
          top = triggerRect.top + triggerRect.height / 2 - popoverRect.height / 2;
          left = triggerRect.left - popoverRect.width - 8;
        } else if (finalPlacement === 'right') {
          top = triggerRect.top + triggerRect.height / 2 - popoverRect.height / 2;
          left = triggerRect.right + 8;
        }

        // Pastikan nggak keluar viewport
        if (left < 8) left = 8;
        if (left + popoverRect.width > viewportWidth - 8) {
          left = viewportWidth - popoverRect.width - 8;
        }
        if (top < 8) top = 8;
        if (top + popoverRect.height > viewportHeight - 8) {
          top = viewportHeight - popoverRect.height - 8;
        }

        setActualPlacement(finalPlacement);
        setPosition({ top, left });
      }
    }, [open, customPosition]);

    useImperativeHandle(ref, () => ({
      toggle(value, position, content) {
        if (position) setCustomPosition(position);
        if (content) setPopoverContent(content);
        if (value) {
          handleMouseEnter();
        } else {
          handleMouseLeave();
        }
      }
    }));

    return (
      <div
        ref={triggerRef}
        className="relative inline-block"
        onMouseEnter={showOnClick ? undefined : handleMouseEnter}
        onClick={showOnClick ? (open ? handleMouseLeave : handleMouseEnter) : undefined}
        onMouseLeave={showOnClick ? undefined : handleMouseLeave}
      >
        <div onClick={showOnClick ? undefined : handleMouseLeave}>{children}</div>

        {open && (
          <div
            ref={popoverRef}
            role="tooltip"
            className="fixed z-50 min-w-fit transform transition-opacity"
            style={{
              top: position.top,
              left: position.left
            }}
          >
            <div
              className={cn(
                'bg-dark-primary rounded-lg shadow-md px-4 py-1.5 text-white dark:bg-dark-secondary dark:border-1 dark:border-zinc-700',
                className
              )}
            >
              <div
                className={cn(
                  'w-2 h-2 bg-dark-primary dark:bg-dark-secondary border-zinc-700 dark:border-zinc-700',
                  className,
                  'absolute rotate-45 -z-10',
                  actualPlacement === 'top' ? 'bottom-[-4px] left-1/2 -translate-x-1/2 border-l border-t' : '',
                  actualPlacement === 'bottom' ? 'top-[-4px] left-1/2 -translate-x-1/2 border-r border-b' : '',
                  actualPlacement === 'left' ? 'right-[-4px] top-1/2 -translate-y-1/2 border-t border-l' : '',
                  actualPlacement === 'right' ? 'left-[-4px] top-1/2 -translate-y-1/2 border-b border-r' : ''
                )}
              />
              {isValidElement(popoverContent) ? (
                content
              ) : (
                <span className="text-sm font-medium text-center line-clamp-2 w-max max-w-64 break-words">
                  {popoverContent}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

Popover.displayName = 'Popover';

export default Popover;
