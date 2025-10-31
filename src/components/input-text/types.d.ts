import { ChangeEventHandler, HTMLInputTypeAttribute, RefObject } from 'react';

export interface InputTextProps {
  ref?: RefObject<HTMLInputElement | null>;
  form: string;
  id: string;
  name: string;
  label?: string;
  value?: string | string[] | number;
  error?: string;
  disabled?: boolean;
  placeholder?: string;
  type?: HTMLInputTypeAttribute;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  className?: string;
  autoComplete?: string;
  control: {
    onChange: (name: string, value: Any) => void;
    onFocus: (name: string) => void;
  };
  showCharCount?: boolean;
  maxlength?: number;
}
