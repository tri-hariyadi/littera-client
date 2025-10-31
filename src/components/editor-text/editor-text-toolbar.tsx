import { ReactNode } from 'react';

import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Braces,
  ChevronDown,
  CodeXml,
  Image,
  Italic,
  Link,
  List,
  ListOrdered,
  Minus,
  Quote,
  Strikethrough,
  Underline
} from 'lucide-react';

import { Button, FileUpload, Popover } from '@/components';
import Dropdown, { DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/dropdown';
import LinkForm from '@/components/editor-text/link-form';
import LinkModal from '@/components/editor-text/link-modal';
import api from '@/lib/api';
import { cn } from '@/lib/utils';

import { IEditorTextToolbarProps } from './types';

const EditorTextToolbar = ({
  formats,
  toggleFormat,
  insertMedia,
  editorRef,
  quill,
  insertDivider
}: IEditorTextToolbarProps) => {
  const toolbarBtn = (label: ReactNode, format: string, value?: Any, activeCheck?: boolean, onClick?: () => void) => (
    <Button
      onMouseDown={(e) => {
        if (format === 'link') return;
        e.preventDefault();
        if (format === 'media') {
          onClick?.();
          return;
        }
        toggleFormat(format, value);
      }}
      className={cn(
        'text-black rounded-lg bg-transparent p-1.5 hover:bg-neutral-300 [&>*]:w-5 [&>*]:h-5 [&>*]:dark:text-white',
        activeCheck ? 'bg-zinc-700 text-white hover:bg-zinc-700' : ''
      )}
    >
      {label}
    </Button>
  );

  const headingBtn = (label: string, value?: Any, active?: boolean) => (
    <button
      onMouseDown={(e) => {
        e.preventDefault();
        toggleFormat('header', value);
      }}
      className="h-10"
    >
      <span className={cn('px-4 h-full flex items-center', active ? 'border-l-2 border-green-700' : '')}>
        <span className={cn(label === 'Heading' ? 'font-bold' : label === 'Subheading' ? 'font-semibold' : '')}>
          {label}
        </span>
      </span>
    </button>
  );

  const getOnOff = (formatState: boolean) => (formatState ? 'on' : 'off');

  const readerOnLoad = async (result: string, file: File | undefined) => {
    const path = await api.postRequest().putPostMedia(file);
  };

  return (
    <div className="flex flex-wrap items-center gap-4 bg-[#F6F5F5] px-6 py-2 rounded-lg self-start dark:bg-dark-secondary dark:*:text-white dark:border-1 dark:border-zinc-700">
      <Dropdown showOverlay={false}>
        <DropdownMenuTrigger>
          <button className="flex items-center gap-2 bg-white px-2.5 py-0.5 rounded-lg dark:bg-dark-primary dark:border-1 dark:border-zinc-700">
            <span>
              {formats.header === undefined
                ? 'Normal'
                : formats.header === 1
                  ? 'Heading'
                  : formats.header === 2
                    ? 'Subheading'
                    : 'Normal'}
            </span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="px-0">
          <DropdownMenuItem className="p-0">
            {headingBtn('Normal', false, formats.header === undefined)}
          </DropdownMenuItem>
          <DropdownMenuItem className="p-0">{headingBtn('Heading', 1, formats.header === 1)}</DropdownMenuItem>
          <DropdownMenuItem className="p-0">{headingBtn('Subheading', 2, formats.header === 2)}</DropdownMenuItem>
        </DropdownMenuContent>
      </Dropdown>

      <div className="flex items-center gap-1.5 border-r-2 border-neutral-700 pr-4">
        <Popover content={`Bold ${getOnOff(formats.bold)}`}>
          {toolbarBtn(<Bold />, 'bold', undefined, formats.bold)}
        </Popover>
        <Popover content={`Italic ${getOnOff(formats.italic)}`}>
          {toolbarBtn(<Italic />, 'italic', undefined, formats.italic)}
        </Popover>
        <Popover content={`Underline ${getOnOff(formats.underline)}`}>
          {toolbarBtn(<Underline className="relative top-[1px]" />, 'underline', undefined, formats.underline)}
        </Popover>
        <Popover content={`Strikethrough ${getOnOff(formats.strike)}`}>
          {toolbarBtn(<Strikethrough />, 'strike', undefined, formats.strike)}
        </Popover>
      </div>

      <div className="flex items-center gap-1 border-r-2 border-neutral-700 pr-4">
        <Popover content={`Align left ${getOnOff(formats.align === undefined)}`}>
          {toolbarBtn(<AlignLeft />, 'align', '', formats.align === undefined)}
        </Popover>
        <Popover content={`Align center ${getOnOff(formats.align === 'center')}`}>
          {toolbarBtn(<AlignCenter />, 'align', 'center', formats.align === 'center')}
        </Popover>
        <Popover content={`Align right ${getOnOff(formats.align === 'right')}`}>
          {toolbarBtn(<AlignRight />, 'align', 'right', formats.align === 'right')}
        </Popover>
        <Popover content={`Align justify ${getOnOff(formats.align === 'justify')}`}>
          {toolbarBtn(<AlignJustify />, 'align', 'justify', formats.align === 'justify')}
        </Popover>

        <Popover content={`Unordered list ${getOnOff(formats.list === 'bullet')}`}>
          {toolbarBtn(<List />, 'list', formats.list === 'bullet' ? false : 'bullet', formats.list === 'bullet')}
        </Popover>
        <Popover content={`Ordered list ${getOnOff(formats.list === 'ordered')}`}>
          {toolbarBtn(
            <ListOrdered />,
            'list',
            formats.list === 'ordered' ? false : 'ordered',
            formats.list === 'ordered'
          )}
        </Popover>
      </div>

      <div className="flex items-center gap-1 border-r-2 border-neutral-700 pr-4">
        <Popover content={`Blockquote ${getOnOff(formats.blockquote)}`}>
          {toolbarBtn(<Quote />, 'blockquote', undefined, formats.blockquote)}
        </Popover>
        <Popover content={`Code ${getOnOff(formats['code-block'])}`}>
          {toolbarBtn(<Braces />, 'code-block', undefined, formats['code-block'])}
        </Popover>

        <Popover content={`Add divider`}>
          <Button
            className={cn('text-black rounded-lg bg-transparent p-1.5 hover:bg-neutral-300')}
            onClick={insertDivider}
          >
            <Minus className="w-5 h-5 dark:text-white" />
          </Button>
        </Popover>
      </div>

      <div className="flex items-center gap-1">
        <LinkModal
          quill={quill}
          trigger={<Popover content="Add link">{toolbarBtn(<Link />, 'link')}</Popover>}
          editorRef={editorRef}
        >
          <LinkForm quill={quill} />
        </LinkModal>
        <Popover content="Add embed">
          {toolbarBtn(<CodeXml />, 'media', undefined, undefined, () =>
            insertMedia('https://www.youtube.com/watch?v=XOmRT6x20RE')
          )}
        </Popover>
        <Popover content="Add image or video">
          <FileUpload accept="image/*,video/*" readerOnload={insertMedia}>
            {(handleImageUpload) => <>{toolbarBtn(<Image />, 'media', undefined, undefined, handleImageUpload)}</>}
          </FileUpload>
        </Popover>
      </div>
    </div>
  );
};

export default EditorTextToolbar;
