'use client';
import 'quill/dist/quill.snow.css';

import { useEffect } from 'react';

import { Edit2, Trash2 } from 'lucide-react';

import { Button, Popover } from '@/components';

import LinkForm from './link-form';
import LinkModal from './link-modal';
import { IEditorTextProps } from './types';

const EditorText = ({ editorRef, popoverRef, dataLinkPopover, quill, linkModalRef }: IEditorTextProps) => {
  useEffect(() => {
    // registerQuillBlots();
  }, []);

  return (
    <>
      <div
        ref={editorRef}
        className="relative [&>*]:max-w-full [&>*]:p-3 [&>*]:rounded [&>*]:focus:outline-none [&>*]:focus:ring-0 [&>*]:focus:ring-transparent [&>*]:relative [&>*]:dark:text-white"
      ></div>

      <Popover
        ref={popoverRef}
        className="link-popover bg-zinc-700"
        placement="top"
        content={
          <div className="flex gap-3.5">
            <a
              href={dataLinkPopover.href}
              rel="noopener noreferrer"
              target="_blank"
              className="max-w-80 truncate whitespace-nowrap overflow-hidden text-sm"
            >
              Visit URL: <span className="text-blue-500 hover:underline">{dataLinkPopover.href}</span>
            </a>
            <div className="flex gap-2">
              <Button
                variant="text"
                className="hover:text-yellow-400"
                onClick={() => linkModalRef.current?.toggle(true)}
              >
                <Edit2 className="w-4 h-4" />
              </Button>
              <div className="h-full w-[1px] bg-white" />
              <Button
                variant="text"
                className="hover:text-red-400"
                onClick={() => {
                  quill?.formatText(dataLinkPopover.index, dataLinkPopover.length, 'link', false);
                  popoverRef.current?.toggle(false);
                }}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        }
      />

      <LinkModal ref={linkModalRef} quill={quill} editorRef={editorRef}>
        <LinkForm quill={quill} initialValue={{ link: dataLinkPopover.href, text: dataLinkPopover.text }} />
      </LinkModal>
    </>
  );
};

export default EditorText;
