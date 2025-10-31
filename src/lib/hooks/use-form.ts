import { useEffect, useRef, useState } from 'react';

import { ArraySchema, NumberSchema, ObjectSchema, schema, StringSchema } from '@/lib/validator';
import { useFormStore } from '@/store/form-store';
import { IFormValues, TFieldValue, Validator } from '@/store/form-store/types';

type TForm<T> = {
  [K in keyof T]: T[K] extends StringSchema
    ? string
    : T[K] extends NumberSchema
      ? number
      : T[K] extends ArraySchema<infer U>
        ? U extends StringSchema
          ? string[]
          : U extends NumberSchema
            ? number[]
            : Any[]
        : T[K] extends ObjectSchema<IFormValues>
          ? { [K in keyof T]: T[K] }
          : Any;
};

const useForm = <T extends Validator<T>>(formName: string, validator?: T, destroyOnUnmount = true) => {
  const formValues = useRef<object>({});
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const setValue = useFormStore((state) => state.setValue);
  const fRegister = useFormStore((state) => state.fRegister);
  const setError = useFormStore((state) => state.setError);
  const setTouched = useFormStore((state) => state.setTouched);
  const destroy = useFormStore((state) => state.destroy);
  const formSchema = validator ? schema.object(validator) : undefined;

  useEffect(() => {
    return () => {
      if (destroyOnUnmount) {
        destroy(formName);
      }
    };
  }, []);

  const onChange = (name: string, value: Any) => {
    setValue(formName, formValues, name, value);
    if (!formSchema) return;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      const keys = name.split('.');
      let current = formSchema;
      for (const key of keys) {
        if (current.getShape() && key in current.getShape()) {
          current = current.getShape()[key] as ObjectSchema<T>;
        }
      }

      const error = current.validate(value, keys[keys.length - 1]) as Any;
      setError(formName, undefined, name, error);
    }, 500);
  };

  const onFocus = () => {
    // setTouched(formName, undefined, name, true);
  };

  const handleSubmit = (onSubmit?: (values: TForm<T>) => void) => {
    const errors = formSchema?.validate(formValues.current);
    setTouched(formName, formValues.current as Any);
    if (errors && !Object.values(errors).every((v) => !v)) {
      setError(formName, errors);
      return;
    }
    onSubmit?.(formValues.current as TForm<T>);
  };

  const control = {
    onChange,
    onFocus
  };

  const register = (field: keyof T | string, initialValue: TFieldValue = null) => {
    fRegister(formName, formValues, field as string, initialValue);
    return { name: field as string, form: formName, id: field as string, control };
  };

  return {
    control,
    register,
    isLoading,
    setIsLoading,
    handleSubmit
  };
};

export default useForm;
