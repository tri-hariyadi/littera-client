import { ChangeEventHandler } from 'react';

import { TInputValue } from '@/store/form-store/types';

export interface SelectProps {
  form: string;
  name: string;
  control: {
    onChange: (name: string, value: Any) => void;
    onFocus: (name: string) => void;
  };
  id: string;
  values: Array<{ label: string; value: TInputValue }>;
  label?: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  isMultiple?: boolean;
}
