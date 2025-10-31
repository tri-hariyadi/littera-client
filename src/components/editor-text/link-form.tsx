import { MouseEventHandler, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { Range } from 'quill';

import { Button, InputText, InputTextArea } from '@/components';
import useForm from '@/lib/hooks/use-form';
import { schema } from '@/lib/validator';
import { useFormStore } from '@/store/form-store';

import { ILinkFormProps } from './types';

const LinkForm = ({ quill, initialValue }: ILinkFormProps) => {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const linkValue = useFormStore((state) => state.getValue('link', 'link'));
  const textValue = useFormStore((state) => state.getValue('link', 'text'));
  const [disabled, setDisabled] = useState(true);
  const [range, setRange] = useState<Range | null>(null);

  const { register, handleSubmit } = useForm('link', {
    text: schema.string().optional(),
    link: schema.string()
  });

  const onSubmit: MouseEventHandler<HTMLButtonElement> = (e) =>
    handleSubmit((values) => {
      if (!range) return;

      // if there is text selection -> change to be link
      if (range.length > 0) {
        quill?.format('link', values.link);
      }
      // if there is no text selection -> add custom texts
      else {
        quill?.insertText(range.index, values.text, 'link', values.link);
      }
      e.currentTarget.blur();
    });

  useLayoutEffect(() => {
    if (!quill) return;

    const rangeSel = quill.getSelection();
    setRange(rangeSel);
    setTimeout(() => {
      if (rangeSel && rangeSel.length <= 0) {
        textAreaRef.current?.focus();
      } else {
        inputRef.current?.focus();
      }
    }, 100);
  }, [quill]);

  useEffect(() => {
    if (range && range.length <= 0) {
      if (linkValue && textValue) {
        setDisabled(false);
      } else {
        setDisabled(true);
      }

      return;
    }

    if (linkValue) {
      setDisabled(false);
    } else {
      setDisabled(true);
    }
  }, [linkValue, textValue, range]);

  return (
    <>
      <h2 className="font-bold text-sm mb-4">Add Link</h2>
      {(range?.length || 0) <= 0 && (
        <InputTextArea
          {...register('text', initialValue?.text)}
          ref={textAreaRef}
          label="Text"
          autoComplete="off"
          placeholder="Tambahkan teks di sini"
          rows={3}
        />
      )}
      <InputText
        ref={inputRef}
        {...register('link', initialValue?.link)}
        label="Link"
        autoComplete="off"
        placeholder="Paste link disini"
      />
      <div className="flex gap-2 justify-end">
        <Button variant="danger" onClick={(e) => e.currentTarget.blur()}>
          Cancel
        </Button>
        <Button isDisabled={disabled} onClick={onSubmit} className={disabled ? 'hover:cursor-not-allowed' : ''}>
          Apply
        </Button>
      </div>
    </>
  );
};

export default LinkForm;
