import { ChangeEventHandler, RefObject } from 'react';

export interface InputTextAreaProps {
  ref?: RefObject<HTMLTextAreaElement | null>;
  form: string;
  id: string;
  name: string;
  label?: string;
  value?: string | string[] | number;
  error?: string;
  disabled?: boolean;
  placeholder?: string;
  rows?: number;
  onChange?: ChangeEventHandler<HTMLTextAreaElement>;
  className?: string;
  autoComplete?: string;
  control: {
    onChange: (name: string, value: Any) => void;
    onFocus: (name: string) => void;
  };
  showCharCount?: boolean;
  maxlength?: number;
}
