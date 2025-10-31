'use client';

import Link from 'next/link';

import { cn } from '@/lib/utils';

import { ButtonProps } from './types';

const Button = ({
  type,
  isLoading,
  isDisabled,
  children,
  className,
  variant = 'primary',
  href,
  onClick,
  isBlock,
  outline = false,
  ...props
}: ButtonProps) => {
  const classNames = ['text-sm text-white px-4 py-2 rounded-full hover:cursor-pointer'];

  if (variant === 'primary') {
    classNames.push('bg-blue-800');
    classNames.push('hover:bg-blue-primary');
  }

  if (variant === 'secondary') {
    classNames.push('bg-violet-700');
  }

  if (variant === 'danger') {
    classNames.push('bg-red-600');
    classNames.push('hover:bg-red-700');
  }

  if (variant === 'text') {
    classNames.push('px-0 py-0');
  }

  if (outline) {
    classNames.push('bg-transparent border-1');
    if (variant === 'danger') classNames.push('border-red-600 text-red-600 hover:bg-red-600/4');
    if (variant === 'primary')
      classNames.push(
        'border-blue-800 text-blue-800 hover:bg-blue-primary/4 dark:border-blue-500 dark:text-blue-500 dark:hover:hover:bg-blue-500/10'
      );
  }

  if (isBlock) {
    classNames.push('block w-full');
  }

  if (className) {
    classNames.push(className);
  }

  if (isDisabled) {
    return (
      <span className={cn(classNames.filter((c) => !c.toLowerCase().includes('hover:bg')).join(' '), 'opacity-50')}>
        <div className="flex justify-center items-center">{children}</div>
      </span>
    );
  }

  if (isLoading) {
    return (
      <span className={cn([classNames.join(' '), 'flex justify-center items-center space-x-2 opacity-80'].join(' '))}>
        <span className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin text-white"></span>
        <span className="font-bold text-white">Loading...</span>
      </span>
    );
  }

  if (type === 'link') {
    return (
      <Link href={href as string} className={cn(classNames.join(' '))} onClick={(e) => onClick?.(e as Any)}>
        {children}
      </Link>
    );
  }

  return (
    <button {...props} className={cn(classNames.join(' '))} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
