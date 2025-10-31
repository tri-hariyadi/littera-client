import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { Blot } from 'parchment';
import Quill from 'quill';

import { IPopoverRef } from '@/components/popover/types';
import api from '@/lib/api';

import { IVideoEmbedRef } from './custom-blots/video-embed';
import { IEditorFormats, ILinkModalRef } from './types';

const useData = () => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const quillRef = useRef<Quill>(null);
  const lastRangeRef = useRef<Any>(null);
  const popoverRef = useRef<IPopoverRef>(null);
  const linkModalRef = useRef<ILinkModalRef>(null);
  const videoPlaceholderBlot = useRef<Any>(null);
  const videoEmbedRef = useRef<IVideoEmbedRef>(null);

  const [formats, setFormats] = useState<IEditorFormats>({});
  const [dataLinkPopover, setDataLinkPopover] = useState({ href: '', text: '', index: 0, length: 0 });

  const updateFormats = (range?: Any) => {
    const quill = quillRef.current;
    if (!quill) return;
    let f: Record<string, Any>;
    try {
      if (range && range.length) {
        f = quill.getFormat(range.index, range.length);
      } else {
        // collapsed cursor: get active formats at cursor
        f = quill.getFormat();
      }
    } catch {
      f = {};
    }
    setFormats(f);
  };

  const handleMouseOver = async (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'A') {
      const Quill = (await import('quill')).default;
      const rect = target.getBoundingClientRect();
      const index = quillRef.current!.getIndex(Quill.find(target) as Blot); // posisi link di quill
      const length = target.textContent?.length || 0;

      setDataLinkPopover({ href: target.getAttribute('href') || '', text: target.innerText, index, length });
      popoverRef.current?.toggle(true, rect);
    }
  };

  const handleMouseOut = (e: MouseEvent) => {
    const related = e.relatedTarget as HTMLElement | null;
    if (!related || !related.closest('.link-popover')) {
      popoverRef.current?.toggle(false);
    }
  };

  useEffect(() => {
    (async () => {
      await import('./custom-blots/image-with-caption-blot');
      await import('./custom-blots/divider-blot');
      const { VideoPlaceholderBlot } = await import('./custom-blots/video-placeholder-blot');
      videoPlaceholderBlot.current = VideoPlaceholderBlot;
      const Quill = (await import('quill')).default;

      if (editorRef.current) {
        quillRef.current = new Quill(editorRef.current, {
          theme: 'snow',
          placeholder: 'Tulis konten di sini...',
          modules: { toolbar: false },
          formats: [
            'bold',
            'italic',
            'header',
            'underline',
            'strike',
            'link',
            'image',
            'video',
            'blockquote',
            'code-block',
            'list',
            'align',
            // custom
            'divider',
            'imagePlaceholder',
            'imageWithCaption',
            'video-placeholder'
          ]
        });
        editorRef.current.classList.remove('ql-container');

        const cleanupEmptyParagraph = (quill: Quill, index: number) => {
          const [line, offset] = quill.getLine(index);
          if (line && line.domNode.tagName === 'P' && line.domNode.innerHTML === '<br>') {
            line.remove();
          }
        };

        quillRef.current.on('selection-change', (range: Any) => {
          if (!quillRef.current) return;
          lastRangeRef.current = range;
          updateFormats(range);
        });

        quillRef.current.on('text-change', () => {
          updateFormats(quillRef.current!.getSelection() ?? lastRangeRef.current);
        });

        quillRef.current!.keyboard.addBinding({ key: 'Backspace' }, (range, context) => {
          console.log('KEY Binding');
          const [blot] = quillRef.current!.scroll.descendant(
            (b: any) => b.statics.blotName === 'video-placeholder',
            range.index
          );

          if (blot) {
            const blotIndex = blot.offset(quillRef.current!.scroll);
            blot.remove();

            // cleanup paragraf kosong setelah blot
            cleanupEmptyParagraph(quillRef.current!, blotIndex);

            // pindahin caret ke paragraf sebelum blot
            const [prevLine] = quillRef.current!.getLine(blotIndex - 1);
            if (prevLine) {
              const prevIndex = prevLine.offset(quillRef.current!.scroll) + prevLine.length();
              quillRef.current!.setSelection(prevIndex, 0, 'user');
            } else {
              quillRef.current!.setSelection(Math.max(blotIndex - 1, 0), 0, 'user');
            }

            return false;
          }

          return true;
        });

        updateFormats(quillRef.current.getSelection() ?? lastRangeRef.current);
      }
    })();

    return () => {
      if (quillRef.current?.off) {
        quillRef.current.off('selection-change');
        quillRef.current.off('text-change');
      }
    };
  }, []);

  useLayoutEffect(() => {
    editorRef.current?.addEventListener('mouseover', handleMouseOver);
    editorRef.current?.addEventListener('mouseout', handleMouseOut);

    return () => {
      editorRef.current?.removeEventListener('mouseover', handleMouseOver);
      editorRef.current?.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  const toggleFormat = (format: string, value?: Any) => {
    const quill = quillRef.current;
    if (!quill) return;

    const sel = quill.getSelection() ?? lastRangeRef.current;
    // determine current active state
    const currentFormats = sel && sel.length ? quill.getFormat(sel.index, sel.length) : quill.getFormat();
    const isActive = Boolean(currentFormats && currentFormats[format]);
    const newVal = value === undefined ? !isActive : value;

    // apply format (works both for selection & collapsed cursor)
    quill.format(format, newVal);

    // schedule immediate update of UI state (give Quill a tick)
    setTimeout(() => updateFormats(quill.getSelection() ?? lastRangeRef.current), 0);
  };

  const insertDivider = () => {
    const range = quillRef.current?.getSelection(true);
    if (!range || !quillRef.current) return;

    quillRef.current.insertText(range.index, '\n');
    quillRef.current.insertEmbed(range.index + 1, 'divider', true);
    quillRef.current.setSelection(range.index + 2, 0);
  };

  const getYoutubeEmbedURL = (url: string) => {
    const regExp = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/;
    const match = url.match(regExp);
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  };

  const handleUploadImage = async (result: string, file: File | undefined) => {
    const quill = quillRef.current;
    if (!quill) return;
    const range = quill.getSelection(true);
    const insertIndex = range.index;

    quill.insertEmbed(insertIndex, 'imagePlaceholder', result);

    const path = await api.postRequest().putPostMedia(file);
    if (path) {
      quill.deleteText(insertIndex, 1);
      quill.insertEmbed(insertIndex, 'imageWithCaption', { src: path });
      quill.insertText(insertIndex + 1, '\n'); // newline for paragraph
      quill.setSelection(insertIndex + 2, 0); // Move caret to new paragraph
    } else {
      quill.deleteText(insertIndex, 1);
    }
  };

  const handleUploadVideo = async (file: File | undefined) => {
    if (!quillRef.current) return;
    const range = quillRef.current.getSelection(true);
    const uploadId = Date.now().toString();

    // insert placeholder
    quillRef.current.insertEmbed(range.index, 'video-placeholder', { id: uploadId });
    // const leaf = quillRef.current.getLeaf(range.index + 1);
    // if (leaf && leaf[0] instanceof Quill.import('blots/break')) {
    //   quillRef.current.deleteText(range.index + 1, 1, 'silent');
    // }
    // const [blot, _] = quillRef.current.scroll.descendant(videoPlaceholderBlot.current, range.index);
    // if (!blot) return;
    // const container = (blot.domNode as Element).querySelector('.video-embed-container');
    // const root = createRoot(container!);
    // const deleteVideo = () => {
    //   root.unmount();
    //
    //   // simpan index blot sebelum dihapus
    //   const blotIndex = blot.offset(quillRef.current!.scroll);
    //
    //   // hapus embed
    //   blot.remove();
    //
    //   // cek total length biar ga out of range
    //   const length = quillRef.current!.getLength();
    //
    //   // set caret: coba ke posisi sebelumnya
    //   const targetIndex = Math.min(blotIndex, length - 1);
    //
    //   quillRef.current!.setSelection(targetIndex, 0, 'user');
    // };
    // if (blot) {
    //   root.render(
    //     <VideoEmbed ref={videoEmbedRef} fileName={file?.name} fileSize={file?.size} onDelete={deleteVideo} />
    //   );
    //   (blot.domNode as Any)._reactRoot = root;
    // }
    // quillRef.current.insertText(range.index + 1, '\n'); // newline for paragraph
    // quillRef.current.setSelection(range.index + 2, 0);

    // try {
    //   await api.postRequest().putPostMedia(file, (percent, remainingTime, url) => {
    //     videoEmbedRef.current?.updateProgress?.(percent, remainingTime, url);
    //   });
    // } catch {
    //   deleteVideo();
    // }
  };

  const insertMedia = (result: string, file: File | undefined) => {
    if (result.startsWith('data:image')) {
      handleUploadImage(result, file);
    } else if (result.startsWith('data:video')) {
      handleUploadVideo(file);
    }
  };

  return {
    editorRef,
    quillRef,
    popoverRef,
    dataLinkPopover,
    linkModalRef,
    formats,
    toggleFormat,
    insertMedia,
    insertDivider
  };
};

export default useData;
