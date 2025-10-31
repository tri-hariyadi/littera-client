'use client';

import { useState } from 'react';

import { X } from 'lucide-react';

import Button from '@/components/button';
import Dropdown, { DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/dropdown';
import Show from '@/components/show';
import { cn } from '@/lib/utils';
import { useFormStore } from '@/store/form-store';

import { SelectProps } from './types';

const Select = ({
  form,
  name,
  control,
  className,
  id,
  values,
  label,
  disabled,
  placeholder,
  onChange,
  isMultiple = false
}: SelectProps) => {
  const error = useFormStore((state) => state.getError(form, name));
  const touch = useFormStore((state) => state.getTouched(form, name));
  const value = useFormStore((state) => state.getValue(form, name));
  const [filterValue, setFilterValue] = useState('');

  const classNames = cn(
    'outline outline-1 outline-transparent focus-within:shadow-md bg-[#F6F5F5] py-2 px-4 rounded-lg mt-1 flex items-center gap-2 dark:bg-dark-secondary dark:border-1 dark:border-zinc-800',
    error && touch
      ? 'border-red-600 focus-within:outline-red-700 focus-within:shadow-red-500/50'
      : 'border-gray-300 focus-within:outline-blue-500 focus-within:shadow-blue-500/50',
    className
  );

  const onRemoveValue = (deletedValue: string) => {
    const index = (value as string[]).findIndex((v) => v === deletedValue);
    const newValue = [...(value as string[])].toSpliced(index, 1);
    control.onChange(name, newValue);
  };

  const filteredValues = values.filter((v) =>
    filterValue ? v.label.toLowerCase().includes(filterValue.toLowerCase()) : true
  );

  return (
    <div className="mb-4">
      <Show.When isTrue={label}>
        <label htmlFor={id} className="text-[#6B6B6B] text-sm dark:text-white">
          {label}
        </label>
      </Show.When>
      <Dropdown showOverlay={false}>
        <DropdownMenuTrigger
          layout={(children) => (
            <>
              <div className={classNames}>
                {isMultiple &&
                  (value as string[])?.map((v, idx) => (
                    <span
                      key={`value-multiple-${name}-${idx}`}
                      className="flex gap-2 items-center justify-center bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm cursor-grab dark:bg-blue-900 dark:text-blue-300"
                    >
                      {v}
                      <Button
                        variant="text"
                        className="text-blue-800 dark:text-blue-300"
                        onClick={() => onRemoveValue(v)}
                      >
                        <X className="w-3.5 h-3.5" />
                      </Button>
                    </span>
                  ))}
                {children}
              </div>
              <Show.When isTrue={error && touch}>
                <span className="text-red-600 text-sm mr-auto">{error}</span>
              </Show.When>
            </>
          )}
        >
          <input
            id={id}
            name={name}
            type="text"
            disabled={disabled}
            placeholder={placeholder}
            value={filterValue}
            onChange={(e) => {
              onChange?.(e);
              setFilterValue(e.target.value);
            }}
            autoComplete="off"
            onFocus={() => control.onFocus(name)}
            className="flex-1 text-black focus:outline-none focus:ring-0 focus:border-none w-full h-7 text-sm dark:placeholder-zinc-400 dark:text-white"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-96">
          {filteredValues.length ? (
            filteredValues.map((v, idx) => (
              <DropdownMenuItem
                key={`select-${name}-${idx}`}
                className="py-2"
                onClick={() => {
                  if (isMultiple) {
                    setFilterValue('');
                    const currValue = [...(value as string[]), v.value];
                    control.onChange(name, currValue);
                    return;
                  }

                  setFilterValue(v.label);
                  control.onChange(name, v.value);
                }}
              >
                <span>{v.label || 'Not found'}</span>
              </DropdownMenuItem>
            ))
          ) : (
            <DropdownMenuItem className="flex justify-center text-neutral-500">
              <span>Tidak ditemukan</span>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </Dropdown>
    </div>
  );
};

export default Select;
