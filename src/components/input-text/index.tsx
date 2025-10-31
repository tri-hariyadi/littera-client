'use client';

import { useState } from 'react';

import { Eye, EyeOff } from 'lucide-react';

import Button from '@/components/button';
import { cn } from '@/lib/utils';
import { useFormStore } from '@/store/form-store';

import { InputTextProps } from './types';

import Show from '../show';

const InputText = ({
  ref,
  form,
  id,
  name,
  label,
  disabled,
  placeholder,
  onChange,
  control,
  className,
  type,
  autoComplete,
  showCharCount = false,
  maxlength
}: InputTextProps) => {
  const error = useFormStore((state) => state.getError(form, name));
  const touch = useFormStore((state) => state.getTouched(form, name));
  const value = useFormStore((state) => state.getValue(form, name));
  const [secure, setSecure] = useState(type === 'password');

  const classNames = cn(
    'outline outline-1 outline-transparent focus-within:shadow-md bg-[#F6F5F5] py-2 px-4 rounded-lg mt-1 flex justify-center items-center gap-2 dark:bg-dark-secondary dark:border-1 dark:border-zinc-800',
    error && touch
      ? 'border-red-600 focus-within:outline-red-700 focus-within:shadow-red-500/50'
      : 'border-gray-300 focus-within:outline-blue-500 focus-within:shadow-blue-500/50',
    className
  );

  return (
    <div className="mb-4">
      <Show.When isTrue={label}>
        <label htmlFor={id} className="text-[#6B6B6B] text-sm dark:text-white">
          {label}
        </label>
      </Show.When>
      <div className={classNames}>
        <input
          ref={ref}
          id={id}
          name={name}
          type={!secure ? 'text' : type}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={(value as string) || ''}
          maxLength={maxlength}
          onChange={(e) => {
            onChange?.(e);
            control.onChange(name, e.target.value);
          }}
          onFocus={() => control.onFocus(name)}
          className="flex-1 text-black focus:outline-none focus:ring-0 focus:border-none w-full h-7 text-sm dark:placeholder-zinc-400 dark:text-white"
        />
        <Show.When isTrue={type === 'password'}>
          <Button variant="text" className="px-0 py-0" onClick={() => setSecure((v) => !v)}>
            <Show>
              <Show.When isTrue={secure}>
                <EyeOff className="w-5 h-5 text-neutral-400" />
              </Show.When>
              <Show.Else>
                <Eye className="w-5 h-5 text-neutral-400" />
              </Show.Else>
            </Show>
          </Button>
        </Show.When>
      </div>
      <div className="flex gap-2 mt-1">
        <Show.When isTrue={error && touch}>
          <span className="text-red-600 text-sm mr-auto">{error}</span>
        </Show.When>
        <Show.When isTrue={showCharCount && maxlength}>
          <span className="ml-auto text-sm text-[#6B6B6B]">{`${(value as string)?.length || 0}/${maxlength}`}</span>
        </Show.When>
      </div>
    </div>
  );
};

export default InputText;
