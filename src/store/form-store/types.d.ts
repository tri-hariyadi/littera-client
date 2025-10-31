import { RefObject } from 'react';

import { ArraySchema, NumberSchema, ObjectSchema, StringSchema } from '@/lib/validator';

export type TInputValue = string | number | string[] | FileList | boolean | null;
export type TFieldValue = TInputValue | { [key: string]: TInputValue };

export interface IFormValues {
  [key: string]: TFieldValue;
}

export type Validator<T extends IFormValues> = {
  [K: keyof T]: StringSchema | NumberSchema | ArraySchema<T> | ObjectSchema<T>;
};

export interface IForm {
  forms: Array<{
    name: string;
    state: {
      errors: Record<string, string | Record<string, string | undefined> | undefined>;
      values: IFormValues;
      touches: Record<string, boolean>;
    };
  }>;
  fRegister: (form: string, refObject: RefObject<Partial<IFormValues>>, field: string, value?: TFieldValue) => void;
  setValue: (form: string, refObject: RefObject<Partial<IFormValues>>, field: string, value: TFieldValue) => void;
  setError: (
    form: string,
    errors: Partial<Record<string, string | Record<string, string | undefined> | undefined>> | undefined,
    field?: string,
    error?: string
  ) => void;
  setTouched: (form: string, touches?: IFormValues, field?: string, touched?: boolean) => void;
  getValue: (form: string, field: string) => TFieldValue;
  getError: (form: string, field: string) => string | undefined;
  getTouched: (form: string, field: string) => boolean;
  destroy: (form: string) => void;
}
