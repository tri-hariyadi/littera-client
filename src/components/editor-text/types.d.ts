import { ReactNode, RefObject } from 'react';

import Quill from 'quill';

import { IPopoverRef } from '@/components/popover/types';

export interface IEditorFormats {
  [key: string]: unknown;
}

export interface IEditorTextProps {
  editorRef: RefObject<HTMLDivElement | null>;
  popoverRef: RefObject<IPopoverRef | null>;
  dataLinkPopover: { href: string; text: string; index: number; length: number };
  quill: Quill | null;
  linkModalRef: RefObject<ILinkModalRef | null>;
}

export interface IEditorTextToolbarProps {
  formats: Record<string, Any>;
  toggleFormat: (format: string, value?: Any) => void;
  insertMedia: (url: string) => void;
  editorRef: RefObject<HTMLDivElement | null>;
  quill: Quill | null;
  insertDivider: () => void;
}

export interface LinkModalProps {
  quill: Quill | null;
  children?: ReactNode;
  trigger?: ReactNode;
  editorRef: RefObject<HTMLDivElement | null>;
  className?: string;
}

export interface ILinkModalRef {
  toggle: (value: boolean | ((value: boolean) => boolean)) => void;
}

export interface ILinkFormProps {
  type?: 'link' | 'embed';
  quill: Quill | null;
  initialValue?: {
    link: string;
    text: string;
  };
}
